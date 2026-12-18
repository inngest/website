import { NextResponse } from "next/server";

/**
 * The visitor's country (and subdivision, e.g. "QC") from Vercel's
 * geolocation headers. Only used by utils/consent.ts as a fallback when
 * DataGrail doesn't load. Empty strings when unknown (e.g. local dev).
 */
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  return NextResponse.json(
    {
      country: req.headers.get("x-vercel-ip-country") ?? "",
      region: req.headers.get("x-vercel-ip-country-region") ?? "",
    },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
