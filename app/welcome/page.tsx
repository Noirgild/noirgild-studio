import { redirect } from "next/navigation";
import { site } from "@/config/site";
import { Shell, Card, Notice } from "@/components/Shell";
import { loginLink } from "@/lib/server";
import { fulfillCheckout } from "@/lib/onboarding";
import { supabaseAdmin } from "@/lib/supabase";

export const metadata = { title: `Welcome | ${site.brandName}`, robots: { index: false } };
export const dynamic = "force-dynamic";

/** Stripe sends the client here after payment: we log them in and open their brief. */
export default async function Welcome(props: { searchParams: Promise<{ session_id?: string }> }) {
  const searchParams = await props.searchParams;
  if (!searchParams.session_id) redirect("/");
  const result = await fulfillCheckout(searchParams.session_id).catch((e) => {
    console.error("[welcome] fulfillment failed", (e as Error).message);
    return null;
  });
  if (!result || !result.ok) {
    const pending = result && result.reason === "unpaid";
    return (
      <Shell>
        <Card>
          <h1 className="text-[32px] font-medium tracking-tightest">{pending ? "Payment pending" : "We’re checking your order"}</h1>
          <p className="mt-3 text-muted">
            {pending
              ? "We’re waiting for confirmation from your bank. You’ll receive an email as soon as it’s done."
              : `We couldn’t confirm your order automatically. Don’t worry: if your payment went through, you’ll receive a confirmation email shortly. Otherwise, contact us at ${site.contactEmail}.`}
          </p>
        </Card>
      </Shell>
    );
  }
  const order = result.order;

  // one-time automatic login right after payment
  if (!order.welcome_used) {
    await supabaseAdmin().from("orders").update({ welcome_used: true }).eq("id", order.id);
    redirect(await loginLink(order.email, `/account/orders/${order.id}`));
  }

  return (
    <Shell>
      <Card>
        <h1 className="text-[32px] font-medium tracking-tightest">Thank you, your order is confirmed.</h1>
        <div className="mt-6">
          <Notice>We sent a login link to {order.email}. Open it to fill in your brief.</Notice>
        </div>
      </Card>
    </Shell>
  );
}
