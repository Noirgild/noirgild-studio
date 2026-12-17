import { webhookSecretAllowed } from "@/lib/isolation";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe, stripeIsLive } from "@/lib/server";
import { fulfillCheckout } from "@/lib/onboarding";
import { env } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Stripe calls this URL after each payment. */
export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature");
  const secret = env("STRIPE_WEBHOOK_SECRET");
  if (secret && !webhookSecretAllowed(secret)) {
    // test copy with an inherited production secret: refuse rather than accept real-looking events
    console.error("[stripe webhook] test copy: STRIPE_WEBHOOK_SECRET must be a simulation secret (whsec_preview_ / whsec_local_)");
    return NextResponse.json({ error: "Webhook not configured for this test copy" }, { status: 400 });
  }
  if (!secret) {
    console.error("[stripe webhook] STRIPE_WEBHOOK_SECRET is missing in this environment");
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }
  if (!sig) return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await req.text(), sig, secret);
  } catch (e) {
    console.error("[stripe webhook] signature check failed (check that STRIPE_WEBHOOK_SECRET matches this endpoint):", (e as Error).message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Test events and live events must never be mixed: ignore an event from the other mode.
  if (event.livemode !== stripeIsLive()) {
    console.error("[stripe webhook] ignored event from the other Stripe mode:", event.id, event.livemode ? "live" : "test");
    return NextResponse.json({ received: true, ignored: "mode mismatch" });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    try {
      // the session is re-read from Stripe inside fulfillCheckout (the event content is not trusted on its own)
      await fulfillCheckout((event.data.object as Stripe.Checkout.Session).id);
    } catch (e) {
      console.error("[stripe webhook] order processing failed:", event.id, (e as Error).message);
      return NextResponse.json({ error: "Processing failed" }, { status: 500 });
    }
  }
  return NextResponse.json({ received: true });
}
