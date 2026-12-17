import { NextResponse } from "next/server";
import { siteEnv, siteUrl } from "@/lib/server";
import { PRODUCTION_SUPABASE_REF, TEST_SUPABASE_REF, TEST_EMAIL_RECIPIENT, supabaseRefFromUrl, webhookSecretAllowed } from "@/lib/isolation";

export const dynamic = "force-dynamic";

/**
 * Test copies only (Vercel preview, your computer): shows WHICH services this copy uses, never a secret.
 * Lets you check, with a screenshot, that a preview talks to the TEST database and Stripe TEST mode.
 * Always 404 in production.
 */
export async function GET() {
  if (siteEnv() === "production") return new NextResponse("Not found", { status: 404 });
  const fmt = (v: string | undefined, prefixes: string[]) => {
    const s = (v || "").trim();
    if (!s) return "missing";
    const p = prefixes.find((x) => s.startsWith(x));
    return p ? `${p}… (set)` : "set (unexpected format)";
  };
  const supabaseHost = (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "").host;
    } catch {
      return "missing";
    }
  })();
  return NextResponse.json(
    {
      site_env: siteEnv(),
      git_branch: process.env.VERCEL_GIT_COMMIT_REF || "(local)",
      commit: (process.env.VERCEL_GIT_COMMIT_SHA || "").slice(0, 7) || "(local)",
      site_url_used_in_links: await siteUrl(),
      supabase_project: supabaseHost,
      supabase_is_noirgild_test: Boolean(TEST_SUPABASE_REF) && supabaseRefFromUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || "") === TEST_SUPABASE_REF.toLowerCase(),
      supabase_is_production: Boolean(PRODUCTION_SUPABASE_REF) && supabaseRefFromUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || "") === PRODUCTION_SUPABASE_REF.toLowerCase(),
      supabase_publishable_key: fmt(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, ["sb_publishable_"]),
      supabase_secret_key: fmt(process.env.SUPABASE_SECRET_KEY, ["sb_secret_"]),
      legacy_supabase_keys_ignored_here: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY),
      stripe_key: fmt(process.env.STRIPE_SECRET_KEY, ["sk_test_", "sk_live_"]),
      stripe_webhook_secret: !process.env.STRIPE_WEBHOOK_SECRET ? "missing" : webhookSecretAllowed(process.env.STRIPE_WEBHOOK_SECRET) ? "simulation secret (ok)" : "NOT a simulation secret (refused)",
      emails_only_to: TEST_EMAIL_RECIPIENT,
      resend_key: fmt(process.env.RESEND_API_KEY, ["re_"]),
      admin_emails_count: (process.env.ADMIN_EMAILS || "").split(",").filter((e) => e.trim()).length,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
