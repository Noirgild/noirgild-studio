import { site } from "@/config/site";
import { hasSupabase, supabaseAdmin } from "@/lib/supabase";

const TZ = site.businessDays.timeZone;

/**
 * Estimated first-concepts date: start + N business days (Monday to Friday), in the studio time zone.
 * A brief received on a weekend starts counting on the next business day.
 * Days listed in site.businessDays.holidays are skipped.
 */
export function firstConceptsDate(start = new Date(), packageId?: string) {
  const days = site.packages.find((p) => p.id === packageId)?.deliveryDays ?? site.deliveryDays;
  // calendar date in the studio time zone, handled at noon UTC to avoid daylight-saving edge cases
  const ymd = start.toLocaleDateString("en-CA", { timeZone: TZ });
  const d = new Date(`${ymd}T12:00:00Z`);
  let added = 0;
  while (added < days) {
    d.setUTCDate(d.getUTCDate() + 1);
    const wd = d.getUTCDay();
    const iso = d.toISOString().slice(0, 10);
    if (wd !== 0 && wd !== 6 && !site.businessDays.holidays.includes(iso)) added++;
  }
  const weekday = d.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
  const md = d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  return `${weekday}, ${md}`;
}

/** Spots left today = daily capacity − paid orders created today. null = hidden. */
export async function spotsLeftToday(): Promise<number | null> {
  if (!site.showSpotsLeft || !site.dailyCapacity || site.dailyCapacity <= 0) return null;
  if (!hasSupabase()) return site.dailyCapacity;
  try {
    const now = new Date();
    const dayStr = now.toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD
    // start of the day in New York, expressed in UTC (approximation good enough for a counter)
    const offset = new Date(now.toLocaleString("en-US", { timeZone: TZ })).getTime() - now.getTime();
    const start = new Date(new Date(`${dayStr}T00:00:00Z`).getTime() - offset);
    const { count } = await supabaseAdmin()
      .from("orders")
      .select("id", { count: "exact", head: true })
      .gte("created_at", start.toISOString());
    return Math.max(0, site.dailyCapacity - (count || 0));
  } catch {
    return site.dailyCapacity;
  }
}
