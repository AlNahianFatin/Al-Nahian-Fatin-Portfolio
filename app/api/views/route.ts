import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { locate } from "../../../lib/geo";
import crypto from "crypto";

export async function POST(req: Request) {
  let ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "";

  // Local testing only: swap the localhost address for your real public IP.
  if (process.env.NODE_ENV === "development" && ["", "::1", "127.0.0.1", "::ffff:127.0.0.1"].includes(ip)) {
    try {
      const res = await fetch("https://ipwho.is/", { cache: "no-store", signal: AbortSignal.timeout(2500) });
      const data = await res.json();
      if (data.success) ip = data.ip;
    } catch { /* offline: keep the local address */ }
  }
  const userAgent = req.headers.get("user-agent") || "";
  const ipHash = ip ? crypto.createHash("sha256").update(ip).digest("hex") : null;

  try {
    const place = await locate(ip, req.headers);
    await prisma.view.create({ data: { ip: ip || null, ipHash, userAgent, ...place } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("View tracking failed:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
