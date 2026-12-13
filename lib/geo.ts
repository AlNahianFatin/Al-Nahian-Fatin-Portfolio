import { isIP } from "net";

type Place = { city: string | null; region: string | null; country: string | null };
const unknown: Place = { city: null, region: null, country: null };

export async function locate(ip: string, headers: Headers): Promise<Place> {
  // Vercel adds these to every request, so no outside service is needed there.
  const code = headers.get("x-vercel-ip-country");
  if (code) {
    const city = headers.get("x-vercel-ip-city");
    return {
      city: city ? decodeURIComponent(city) : null,
      region: headers.get("x-vercel-ip-country-region"),
      country: new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code,
    };
  }

  // Elsewhere: free lookup (1,000 per day). Local and private addresses have no location.
  if (!isIP(ip) || /^(::1|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|f[cd]|fe80)/i.test(ip)) return unknown;
  try {
    const res = await fetch(`https://ipwho.is/${ip}`, { signal: AbortSignal.timeout(2500), cache: "no-store" });
    const d = await res.json();
    return d.success ? { city: d.city || null, region: d.region || null, country: d.country || null } : unknown;
  } catch {
    return unknown;
  }
}
