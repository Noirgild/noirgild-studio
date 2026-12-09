import { site } from "@/config/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata = { title: `Terms of service | ${site.brandName}` };

/* TEMPLATE — adapt it to your business and have it reviewed by a legal professional. */
export default function Page() {
  return (
    <LegalPage
      title="Terms of service"
      updated="December 2026"
      sections={[
        ["Who we are", `${site.brandName} is operated by ${site.legalName}, ${site.legalAddress}. Contact: ${site.contactEmail}.`],
        [
          "Our service",
          "We design logos and brand identities based on the information you provide in your brief. Designs are created by partner designers we select and reviewed by a project manager before delivery.",
        ],
        ["Orders and payment", "Prices are shown in US dollars and paid once, in advance, by card through Stripe. The content of each package is described on our pricing page at the time of your order."],
        [
          "Business days and delivery",
          `${site.brandName} operates Monday through Friday. You can place an order at any time, including weekends; orders received during weekends are processed starting on the next business day. Delivery times start once your payment is confirmed and your completed brief is received. First concepts are delivered within the time shown on your package (3 business days). Revision and final delivery times depend on your feedback, the revision rounds you use and your final approval, and are not fixed in advance.`,
        ],
        [
          "Concepts and revisions",
          "The number of concepts in your package is the number of initial design options presented to you. A revision round is one consolidated set of feedback on the design direction you selected; a completely new creative direction is not considered a standard revision. Any work outside your package must be agreed upon and quoted separately before it begins.",
        ],
        [
          "Ownership",
          "Once your order is paid in full, you receive commercial ownership rights to the final logo you selected and approved, subject to the terms of any applicable third-party licenses. Concepts you did not select are not transferred. We only use commercially licensed typography; if an optional paid font or third-party asset would require an additional license, we tell you and ask for your approval before using it. Source files are only included when listed in your package. We may show your project in our portfolio unless you ask us not to.",
        ],
        ["Your responsibilities", "You confirm that the information, names and materials you send us can be used legally. We recommend checking trademark availability for your brand name and logo before registering or using them commercially."],
        ["Refunds", "Refunds are governed by our refund policy, which is part of these terms."],
        ["Liability", `To the extent permitted by law, ${site.legalName}'s liability is limited to the amount you paid for your order.`],
      ]}
    />
  );
}
