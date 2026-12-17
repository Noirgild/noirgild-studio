import "server-only";
import type Stripe from "stripe";
import { site, getPackage } from "@/config/site";
import { stripe, stripeIsLive, siteEnv, upsertOrderFromSession, loginLink, sendEmail, notifyAdmins, orderRef, packageLabel, type Order } from "@/lib/server";
import { supabaseAdmin } from "@/lib/supabase";

export type FulfillResult =
  | { ok: true; order: Order; created: boolean }
  | { ok: false; reason: "unpaid" | "invalid" | "other_site"; detail: string };

/**
 * Single, safe order validation used by BOTH the Stripe webhook and the page the client returns to.
 * Follows https://docs.stripe.com/checkout/fulfillment :
 * - always re-reads the Checkout Session from Stripe (never trusts data sent by the browser),
 * - checks mode (test/live), payment status, currency, package and amount,
 * - can run several times, even at the same time, for the same session: one order, one set of emails.
 */
export async function fulfillCheckout(sessionId: string): Promise<FulfillResult> {
  const session = await stripe().checkout.sessions.retrieve(sessionId, { expand: ["line_items"] });

  const bad = (detail: string): FulfillResult => {
    console.error("[fulfillment] rejected", sessionId, detail);
    return { ok: false, reason: "invalid", detail };
  };

  // 0. created by THIS copy of the site (local / preview / production share one Stripe test environment).
  //    Production also accepts sessions without a tag (created by the older production code).
  //    Local and preview copies accept ONLY their own tagged sessions, so they can never pick up a production payment.
  const origin = session.metadata?.site_env;
  if ((origin && origin !== siteEnv()) || (!origin && siteEnv() !== "production")) {
    console.warn("[fulfillment] ignored: session created by", origin, "— this site is", siteEnv(), sessionId);
    return { ok: false, reason: "other_site", detail: `created by ${origin || "an untagged (production) checkout"}` };
  }
  // 1. same Stripe environment as this site (test session on a test site, live on live)
  if (session.livemode !== stripeIsLive()) return bad(`mode mismatch (session ${session.livemode ? "live" : "test"})`);
  // 2. one-time payment, actually paid
  if (session.mode !== "payment") return bad(`unexpected mode ${session.mode}`);
  if (session.payment_status !== "paid") return { ok: false, reason: "unpaid", detail: session.payment_status };
  // 3. currency, package and amount match what the site sells
  if ((session.currency || "").toLowerCase() !== "usd") return bad(`unexpected currency ${session.currency}`);
  const pkg = getPackage(String(session.metadata?.package_id || ""));
  if (!pkg) return bad(`unknown package ${session.metadata?.package_id}`);
  const upsell = session.metadata?.upsell === "true" && pkg.upsell.enabled;
  const expected = (upsell ? pkg.upsell.priceUsd : pkg.priceUsd) * 100;
  const items = session.line_items?.data || [];
  const itemsTotal = items.reduce((sum, i) => sum + (i.amount_subtotal ?? 0), 0);
  if (items.length !== 1 || itemsTotal !== expected || session.amount_subtotal !== expected) {
    return bad(`amount mismatch: expected ${expected}, line items ${itemsTotal}, subtotal ${session.amount_subtotal}`);
  }

  // 4. create the order once (unique Stripe session id in the database)
  const res = await upsertOrderFromSession(session);
  if (!res) return { ok: false, reason: "unpaid", detail: "not paid" };
  const { order, created } = res;

  // 5. send the emails once: claim the "confirmation sent" flag atomically
  if (await claimConfirmation(order.id, created)) {
    // Exactly one caller gets here per order. If an email fails, the claim is released and an error is thrown,
    // so the webhook answers 500 and the next delivery retries. Resend idempotency keys make sure an email
    // that already went out is not sent a second time.
    const link = await loginLink(order.email, `/account/orders/${order.id}`);
    const customer = await sendEmail(
      order.email,
      `Order confirmed — let’s build your brand (#${orderRef(order.id)})`,
      "Your order is confirmed.",
      `Thank you for choosing ${site.brandName}. Your package: <strong>${packageLabel(order)}</strong>.<br><br>
       Next step: fill in your brief (about 5 minutes). Your payment is confirmed: your first concepts arrive within <strong>3 business days of receiving your completed brief</strong>. ${site.weekendNote}`,
      { label: "Fill in my brief", url: link },
      { idempotencyKey: `order-confirmed-${order.id}` }
    );
    const admin = await notifyAdmins(
      `New order #${orderRef(order.id)} — ${packageLabel(order)}`,
      `${order.email} paid $${(order.amount_cents / 100).toFixed(2)}${stripeIsLive() ? "" : " (TEST MODE)"}. Waiting for the brief.`,
      order.id,
      `admin-new-order-${order.id}`
    );
    if (customer === "failed" || admin === "failed") {
      await releaseConfirmation(order.id);
      throw new Error(`confirmation email failed for order ${order.id}; will retry on next delivery`);
    }
  }
  return { ok: true, order, created };
}

/**
 * Returns true for exactly one caller per order. Uses the confirmation_sent_at column
 * (supabase/migrations/2026-12-09-fulfillment.sql). If that column doesn't exist yet,
 * falls back to "the caller that created the order sends the emails".
 */
async function claimConfirmation(orderId: string, created: boolean) {
  const { data, error } = await supabaseAdmin()
    .from("orders")
    .update({ confirmation_sent_at: new Date().toISOString() })
    .eq("id", orderId)
    .is("confirmation_sent_at", null)
    .select("id");
  if (error) return created;
  return (data?.length || 0) === 1;
}

/** Undo the claim so that a later delivery can retry the emails. */
async function releaseConfirmation(orderId: string) {
  await supabaseAdmin().from("orders").update({ confirmation_sent_at: null }).eq("id", orderId);
}

/** @deprecated kept for compatibility: use fulfillCheckout(session.id). */
export async function handlePaidSession(session: Stripe.Checkout.Session) {
  const r = await fulfillCheckout(session.id);
  return r.ok ? r.order : null;
}
