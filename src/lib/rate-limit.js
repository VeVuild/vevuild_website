const memoryBuckets = new Map();
const MAX_MEMORY_KEYS = 10000;

function cleanupMemory(now, windowMs) {
  if (memoryBuckets.size < MAX_MEMORY_KEYS) return;
  for (const [key, entry] of memoryBuckets.entries()) {
    if (now - entry.resetAt >= windowMs) {
      memoryBuckets.delete(key);
    }
  }
  if (memoryBuckets.size >= MAX_MEMORY_KEYS) {
    memoryBuckets.clear();
  }
}

async function checkUpstashRateLimit(key, limit, windowSeconds) {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!baseUrl || !token) return null;

  const pipelineUrl = `${baseUrl}/pipeline`;
  const response = await fetch(pipelineUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, String(windowSeconds), "NX"],
      ["TTL", key],
    ]),
    signal: AbortSignal.timeout(2500),
  });

  if (!response.ok) {
    throw new Error("Redis rate limit request failed");
  }

  const results = await response.json();
  const count = Number(results?.[0]?.result ?? 1);
  const ttl = Number(results?.[2]?.result ?? windowSeconds);
  const retryAfter = ttl > 0 ? ttl : windowSeconds;

  return {
    allowed: count <= limit,
    limit,
    remaining: Math.max(0, limit - count),
    retryAfter,
  };
}

function checkMemoryRateLimit(key, limit, windowSeconds) {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  cleanupMemory(now, windowMs);

  const existing = memoryBuckets.get(key);
  if (!existing || now >= existing.resetAt) {
    memoryBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - 1),
      retryAfter: windowSeconds,
    };
  }

  existing.count += 1;
  const retryAfter = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  return {
    allowed: existing.count <= limit,
    limit,
    remaining: Math.max(0, limit - existing.count),
    retryAfter,
  };
}

export async function rateLimit({
  namespace = "contact",
  identifier = "unknown",
  limit = 5,
  windowSeconds = 600,
}) {
  const safeId = String(identifier).slice(0, 128);
  const key = `rl:${namespace}:${safeId}`;

  try {
    const upstash = await checkUpstashRateLimit(key, limit, windowSeconds);
    if (upstash) return upstash;
  } catch {
    // Fall back to bounded in-memory limiter if Redis is temporarily unreachable
  }

  return checkMemoryRateLimit(key, limit, windowSeconds);
}
