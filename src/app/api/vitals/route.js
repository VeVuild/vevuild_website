import { NextResponse } from "next/server";
import { z } from "zod";

const vitalsSchema = z.object({
  id: z.string().max(80),
  name: z.enum(["CLS", "FCP", "FID", "INP", "LCP", "TTFB", "Next.js-hydration", "Next.js-route-change-to-render", "Next.js-render"]),
  value: z.number().finite().min(0).max(600000),
  rating: z.enum(["good", "needs-improvement", "poor"]).optional(),
  navigationType: z.string().max(40).optional(),
  path: z.string().max(200).optional(),
});

export async function POST(request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > 2048) {
      return new NextResponse(null, { status: 413 });
    }

    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > 2048) {
      return new NextResponse(null, { status: 413 });
    }

    const parsed = vitalsSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return new NextResponse(null, { status: 400 });
    }

    console.info(
      JSON.stringify({
        event: "web_vital",
        ...parsed.data,
        timestamp: new Date().toISOString(),
      })
    );

    return new NextResponse(null, {
      status: 204,
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    return new NextResponse(null, { status: 400 });
  }
}
