import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const UPTIME = "15s";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
} as const;

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "zio-tech-limited",
      region: process.env.VERCEL_REGION ?? "local",
      timestamp: new Date().toISOString(),
      uptime: UPTIME,
    },
    {
      status: 200,
      headers: NO_CACHE_HEADERS,
    }
  );
}

export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: NO_CACHE_HEADERS,
  });
}
