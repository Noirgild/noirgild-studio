/**
 * Test the webhook locally WITHOUT Stripe CLI (Stripe test mode / sandbox only).
 *
 * It reads your most recent paid checkout from Stripe (test key), then sends it to your LOCAL site
 * as a signed webhook, several times at once, exactly as Stripe would. Nothing is charged.
 *
 * Requirements: the site running locally (npm run dev) with .env.local containing
 *   STRIPE_SECRET_KEY=sk_test_...            (test or sandbox key only — live keys are refused)
 *   STRIPE_WEBHOOK_SECRET=whsec_local_noirgild  (any value you choose, used only on your computer)
 *
 * Usage (in a second terminal, from the project folder):
 *   node scripts/replay-stripe-event.js            -> replays the latest paid checkout 3 times in parallel
 *   node scripts/replay-stripe-event.js cs_test_... -> replays a specific checkout session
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
if (!secret) throw new Error("Add STRIPE_WEBHOOK_SECRET=whsec_local_noirgild to .env.local and restart npm run dev.");
const stripe = new Stripe(key);
const url = (env.LOCAL_URL || "http://localhost:3000") + "/api/stripe/webhook";

async function send(payload, sig) {
  const r = await fetch(url, { method: "POST", body: payload, headers: { "content-type": "application/json", "stripe-signature": sig } });
  return `${r.status} ${await r.text()}`;
}

(async () => {
  let sessionId = process.argv[2];
  if (!sessionId) {
    const list = await stripe.checkout.sessions.list({ limit: 10 });
    // only payments made on YOUR LOCAL site (metadata.site_env = "local"), never those of the online site
    const paid = list.data.find((s) => s.payment_status === "paid" && s.metadata?.site_env === "local");
    if (!paid) throw new Error("No paid LOCAL test checkout found. Make a test payment on http://localhost:3000 first (card 4242 4242 4242 4242).");
    sessionId = paid.id;
  }
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.metadata?.site_env !== "local") {
    throw new Error(`Session ${session.id} was not created by your local site (site_env=${session.metadata?.site_env || "none"}). Refusing to replay it.`);
  }
  console.log(`Session ${session.id} · ${session.metadata?.package_id} · ${session.amount_total / 100} ${session.currency} · ${session.payment_status} · ${session.livemode ? "LIVE" : "test"}`);

  const event = JSON.stringify({ id: "evt_local_replay_" + Date.now(), object: "event", livemode: false, type: "checkout.session.completed", data: { object: session } });
  const sig = stripe.webhooks.generateTestHeaderString({ payload: event, secret });

  console.log("A. 3 deliveries at the same time (expect 200 x3, ONE order, ONE set of emails):");
  (await Promise.all([send(event, sig), send(event, sig), send(event, sig)])).forEach((r) => console.log("   ", r));
  console.log("B. same event again later (expect 200, still one order):", await send(event, sig));
  console.log("C. wrong signature (expect 400):", await send(event, stripe.webhooks.generateTestHeaderString({ payload: event, secret: "whsec_wrong" })));
  console.log("Now check: Supabase test project > orders (one row for this session) and your inbox (one confirmation email).");
})().catch((e) => {
  console.error("Error:", e.message);
  process.exit(1);
});
