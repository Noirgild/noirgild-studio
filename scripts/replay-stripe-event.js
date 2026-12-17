/**
 * Test the webhook WITHOUT Stripe CLI and WITHOUT any Stripe webhook endpoint (Stripe test mode only).
 *
 * It reads a paid TEST checkout from Stripe, then sends it to a TEST copy of the site as a signed webhook,
 * several times at once, exactly as Stripe would. Nothing is charged, nothing is changed in Stripe.
 * Only checkouts created by that same test copy (metadata.site_env) are replayed; production is refused.
 *
 * .env.local (on your computer only, never on GitHub):
 *   STRIPE_SECRET_KEY=sk_test_...          test key only — live keys are refused
 *   STRIPE_WEBHOOK_SECRET=whsec_...        same value as the test copy's STRIPE_WEBHOOK_SECRET
 *   # to target the Vercel PREVIEW instead of your computer:
 *   TARGET_URL=https://<branch-preview-url>.vercel.app
 *   VERCEL_AUTOMATION_BYPASS_SECRET=...    Vercel > Settings > Deployment Protection > Protection Bypass for Automation
 *
 * Usage (from the project folder):
 *   node scripts/replay-stripe-event.js            -> latest paid checkout of that copy, 3 times in parallel
 *   node scripts/replay-stripe-event.js cs_test_... -> a specific checkout session of that copy
 */
const fs = require("fs");
const Stripe = require("stripe");

// read .env.local without printing it
const env = Object.fromEntries(
  fs.readFileSync(".env.local", "utf8").split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.split("=")[0], l.slice(l.indexOf("=") + 1).trim()])
);
const key = env.STRIPE_SECRET_KEY || "";
const secret = env.STRIPE_WEBHOOK_SECRET || "";
if (!key.startsWith("sk_test_")) throw new Error("Use a TEST key (sk_test_) in .env.local. Live keys are refused.");
if (!secret) throw new Error("Add STRIPE_WEBHOOK_SECRET (simulation secret) to .env.local.");
if (!/^whsec_(preview|local)_/.test(secret)) throw new Error("STRIPE_WEBHOOK_SECRET must be a SIMULATION secret (whsec_preview_... or whsec_local_...), never the real Stripe secret.");
const stripe = new Stripe(key);
const base = (env.TARGET_URL || env.LOCAL_URL || "http://localhost:3000").replace(/\/$/, "");
const target = base.startsWith("http://localhost") ? "local" : "preview";
if (/x-vercel-protection-bypass/i.test(base)) throw new Error("Never put the bypass secret in a URL. Keep it only in VERCEL_AUTOMATION_BYPASS_SECRET (sent as an HTTP header).");
if (target === "preview") {
  if (!/^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(base)) throw new Error("TARGET_URL must be the https://....vercel.app address of the PREVIEW (never the production domain).");
  if (/^https:\/\/noirgild-studio\.vercel\.app$/.test(base)) throw new Error("This is the PRODUCTION address. Use the preview address of the branch.");
  if (!env.VERCEL_AUTOMATION_BYPASS_SECRET) throw new Error("Add VERCEL_AUTOMATION_BYPASS_SECRET to .env.local (needed to reach a protected preview).");
}
const url = base + "/api/stripe/webhook";
const extra = target === "preview" ? { "x-vercel-protection-bypass": env.VERCEL_AUTOMATION_BYPASS_SECRET } : {};

async function send(payload, sig) {
  const r = await fetch(url, { method: "POST", body: payload, redirect: "manual", headers: { "content-type": "application/json", "stripe-signature": sig, ...extra } });
  return `${r.status} ${(await r.text()).slice(0, 120)}`;
}

(async () => {
  let sessionId = process.argv[2];
  if (!sessionId) {
    const list = await stripe.checkout.sessions.list({ limit: 10 });
    // only payments made on THAT test copy (metadata.site_env), never those of the online site
    const paid = list.data.find((s) => s.payment_status === "paid" && s.metadata?.site_env === target);
    if (!paid) throw new Error(`No paid ${target.toUpperCase()} test checkout found. Make a test payment on ${base} first (card 4242 4242 4242 4242).`);
    sessionId = paid.id;
  }
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.livemode) throw new Error("Live session refused.");
  if (session.metadata?.site_env !== target) {
    throw new Error(`Session ${session.id} was not created by the ${target} copy (site_env=${session.metadata?.site_env || "none"}). Refusing to replay it.`);
  }
  console.log(`Target: ${url} (${target})`);
  console.log(`Session ${session.id} · ${session.metadata?.package_id} · ${session.amount_total / 100} ${session.currency} · ${session.payment_status} · ${session.livemode ? "LIVE" : "test"}`);

  const event = JSON.stringify({ id: "evt_local_replay_" + Date.now(), object: "event", livemode: false, type: "checkout.session.completed", data: { object: session } });
  const sig = stripe.webhooks.generateTestHeaderString({ payload: event, secret });

  console.log("A. 3 deliveries at the same time (expect 200 x3, ONE order, ONE set of emails):");
  (await Promise.all([send(event, sig), send(event, sig), send(event, sig)])).forEach((r) => console.log("   ", r));
  console.log("B. same event again later (expect 200, still one order):", await send(event, sig));
  console.log("C. wrong signature (expect 400):", await send(event, stripe.webhooks.generateTestHeaderString({ payload: event, secret: "whsec_wrong" })));
  console.log("Now check: Supabase noirgild-test > orders (one row for this session) and your inbox (one confirmation email).");
})().catch((e) => {
  console.error("Error:", e.message);
  process.exit(1);
});
