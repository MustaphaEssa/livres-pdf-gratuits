import { NextResponse } from "next/server";
import { isBot } from "@/lib/bot";
import { deviceFromUA, mobileOsFromUA } from "@/lib/device";
import { MEASURE_EVENTS, type MeasureEvent } from "@/lib/measure-events";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { countToday } from "@/lib/stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Mesure d'audience { event, touch } : compteurs quotidiens, sans rien conserver sur
 * le visiteur. Tous les événements concernent les téléphones et tablettes.
 */
export async function POST(request: Request) {
  const userAgent = request.headers.get("user-agent") ?? "";
  if (isBot(userAgent)) return new NextResponse(null, { status: 204 });
  if (!rateLimit(`measure:${clientIp(request)}`, 60, 60 * 60 * 1000).ok) return new NextResponse(null, { status: 429 });

  let body: { event?: unknown; touch?: unknown } = {};
  try {
    body = JSON.parse(await request.text()) ?? {};
  } catch {
    /* corps illisible */
  }
  const event = body.event as MeasureEvent;
  if (!MEASURE_EVENTS.includes(event)) return new NextResponse(null, { status: 400 });

  const touch = body.touch === true;
  const device = deviceFromUA(userAgent, touch);
  if (device !== "mobile" && device !== "tablet") return new NextResponse(null, { status: 204 });
  const os = mobileOsFromUA(userAgent, touch);
  // Chaque bandeau n'existe que sur son système
  if ((event.startsWith("banner:") && os !== "android") || (event.startsWith("ios-banner:") && os !== "ios")) {
    return new NextResponse(null, { status: 204 });
  }

  await countToday(event === "pwa:open" ? `pwa:${os}` : event, device);
  return new NextResponse(null, { status: 204 });
}
