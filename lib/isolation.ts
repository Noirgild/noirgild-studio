/**
 * TEST ISOLATION — applies to every copy of the site that is NOT the production deployment
 * (Vercel previews and your computer). Production behaviour is unchanged.
 *
 * Fill in the two Supabase project IDs ("Reference ID", the xxxx in https://xxxx.supabase.co).
 * They are not secrets. While TEST_SUPABASE_REF is empty, test copies refuse to use any database.
 */
export const PRODUCTION_SUPABASE_REF: string = ""; // project noirgild-studio (production) — never usable from a test copy
export const TEST_SUPABASE_REF: string = ""; // project noirgild-test — the ONLY database a test copy may use

/** The only address that may receive emails from a test copy. */
export const TEST_EMAIL_RECIPIENT = "hello.noirgildstudio@gmail.com";

/** Prefixes of the simulated webhook secrets (never the real Stripe signing secret of production). */
export const TEST_WEBHOOK_SECRET_PREFIXES = ["whsec_preview_", "whsec_local_"];

/** true only for the production deployment on Vercel (server and browser). */
export function isProductionDeployment() {
  return (process.env.VERCEL_ENV || process.env.NEXT_PUBLIC_VERCEL_ENV || "") === "production";
}

/** Supabase project ref from a URL like https://abcd.supabase.co (or "" if not a supabase.co URL). */
export function supabaseRefFromUrl(url: string) {
  try {
    const host = new URL(url).host.toLowerCase();
    const m = host.match(/^([a-z0-9]+)\.supabase\.co$/);
    return m ? m[1] : "";
  } catch {
    return "";
  }
}

/** Throws unless the URL is the TEST project (test copies only). */
export function assertTestSupabaseUrl(url: string) {
  if (isProductionDeployment()) return;
  const ref = supabaseRefFromUrl(url);
  if (!TEST_SUPABASE_REF) throw new Error("Test isolation: TEST_SUPABASE_REF is not set in lib/isolation.ts. No database is used.");
  if (PRODUCTION_SUPABASE_REF && ref === PRODUCTION_SUPABASE_REF.toLowerCase()) throw new Error("Test isolation: the PRODUCTION database is refused here.");
  if (ref !== TEST_SUPABASE_REF.toLowerCase()) throw new Error("Test isolation: NEXT_PUBLIC_SUPABASE_URL is not the noirgild-test project.");
}

/** Test copies: only TEST_EMAIL_RECIPIENT may receive emails. */
export function emailAllowed(to: string) {
  if (isProductionDeployment()) return true;
  return to.trim().toLowerCase() === TEST_EMAIL_RECIPIENT;
}

/** Test copies: the webhook secret must be a simulation secret, never the real production one. */
export function webhookSecretAllowed(secret: string) {
  if (isProductionDeployment()) return true;
  return TEST_WEBHOOK_SECRET_PREFIXES.some((p) => secret.startsWith(p));
}
