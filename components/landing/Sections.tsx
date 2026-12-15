import Link from "next/link";
import { siInstagram, siTiktok } from "simple-icons";
import { site, formatUsd, legalValue, displayLegalName } from "@/config/site";
import { Check, DarkButton, Eyebrow, SectionTitle, Shield, BrandLogo } from "@/components/ui";

const fromPrice = formatUsd(Math.min(...site.packages.map((p) => p.priceUsd)));

/* ---------------- Industries ---------------- */
export function Industries() {
  const list = ["AI startups", "SaaS", "E-commerce", "Beauty", "Health & wellness", "Real estate", "Consulting", "Hospitality", "Food & drink", "Finance"];
  return (
    <section className="border-y border-line bg-white/60 py-6">
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-3">
          {[...list, ...list].map((l, i) => (
            <span key={i} className="whitespace-nowrap rounded-full border border-line bg-white px-5 py-2 text-[15px] text-ink">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Compare ---------------- */
export function Compare() {
  const cols = [
    {
      name: site.brandName,
      price: `From ${fromPrice}`,
      best: true,
      rows: ["First concepts within 3 business days of payment and your completed brief", "Selected partner designers + a project manager", "A custom logo, or a complete visual identity", "Revisions included", "Money-back guarantee"],
    },
    {
      name: "Traditional agency",
      price: "$5,000+",
      rows: ["1 to 2 months", "Endless calls and meetings", "Premium pricing", "Revisions billed by the hour", "Great work, if you can afford it"],
    },
  ];
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <Eyebrow>Why {site.brandName}</Eyebrow>
      <div className="mt-4">
        <SectionTitle>
          Two ways to get a brand. <span className="text-ink/75">One clear choice.</span>
        </SectionTitle>
      </div>
      <div className="mx-auto mt-10 grid max-w-[900px] gap-4 md:grid-cols-2">
        {cols.map((c) => (
          <div
            key={c.name}
            className={`relative rounded-[30px] p-8 ${
              c.best ? "bg-white ring-2 ring-line shadow-float lg:-my-4 lg:py-12" : "border border-line bg-white shadow-card"
            }`}
          >
            {c.best && (
              <>
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[30px]">
                  <div className="blob -right-20 -top-20 h-64 w-64 bg-lime/40" />
                </div>
                <span className="relative mb-5 inline-block rounded-full bg-gradient-brand px-3 py-1 text-[14px] font-medium text-[#0A0A0A]">
                  Best value
                </span>
              </>
            )}
            <p className={`relative text-[16px] ${c.best ? "text-ink" : "text-muted"}`}>{c.name}</p>
            <p className="relative mt-2 text-[44px] font-medium tracking-tightest">{c.price}</p>
            <ul className="relative mt-6 space-y-3.5">
              {c.rows.map((r) => (
                <li key={r} className={`flex gap-3 text-[16px] ${c.best ? "text-ink" : "text-ink"}`}>
                  {c.best ? <Check className="mt-0.5 h-5 w-5 shrink-0 text-lime" /> : <span className="mt-[9px] h-1 w-3 shrink-0 rounded bg-ink/20" />}
                  {r}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-[16px] text-muted">
        Clear packages, fixed prices, no surprises.
      </p>
    </section>
  );
}

/* ---------------- Pricing ---------------- */
export function Pricing({ spots }: { spots: number | null }) {
  return (
    <section id="pricing" className="relative mx-auto max-w-[1400px] scroll-mt-24 px-5 py-14 md:px-10 md:py-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="blob left-1/3 top-40 h-[420px] w-[420px] bg-lime/30" />
      </div>
      <div className="relative text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="mx-auto mt-4 max-w-4xl text-[40px] font-medium leading-[1.05] tracking-tightest md:text-[64px]">
          Choose the right package. <span className="text-gradient">One fixed price.</span>
        </h2>
        <p className="mt-5 text-[18px] text-muted">Every package is paid once. No subscription, no hidden fees.</p>
      </div>

      <div className="relative mt-16 grid items-start gap-5 lg:grid-cols-3">
        {site.packages.map((p) => {
          const dark = p.id !== "basic";
          const featured = p.highlighted;
          return (
            <div
              key={p.id}
              className={`relative flex flex-col overflow-hidden rounded-[32px] p-6 sm:p-8 md:p-10 ${
                featured
                  ? "z-10 bg-white shadow-float ring-2 ring-line lg:-mt-4 lg:pb-12 lg:pt-14"
                  : dark
                  ? "border border-line bg-white shadow-card"
                  : "border border-line bg-white shadow-card"
              }`}
            >
              {featured && (
                <div className="pointer-events-none absolute inset-0">
                  <div className="blob -right-24 -top-24 h-80 w-80 bg-lemon/45" />
                  <div className="blob -bottom-24 -left-16 h-72 w-72 bg-leaf/40" />
                </div>
              )}
              <div className="relative flex items-center justify-between">
                <p className="text-[22px] font-medium tracking-[-0.02em]">{p.name}</p>
                {p.badge && <span className="rounded-full bg-gradient-brand px-3 py-1 text-[14px] font-medium text-[#0A0A0A]">{p.badge}</span>}
              </div>
              {p.headline && <p className="relative mt-1 text-[15px] font-medium text-muted">{p.headline}</p>}
              <p className="relative mt-6 flex items-start text-[56px] font-medium leading-none tracking-tightest sm:mt-8 sm:text-[72px]">
                <span className="mr-1 mt-2 text-[28px]">$</span>
                {p.priceUsd.toLocaleString("en-US")}
              </p>
              <p className={`relative mt-5 text-[16px] leading-relaxed lg:min-h-[78px] ${dark ? "text-ink" : "text-muted"}`}>{p.tagline}</p>
              {p.bestFor && <p className="relative mt-3 text-[14px] italic text-muted lg:min-h-[42px]">{p.bestFor}</p>}

              <Link
                href={`/start?pkg=${p.id}`}
                className={`group relative mt-8 flex items-center justify-center gap-3 rounded-full py-2.5 pl-6 pr-2.5 text-[16px] font-medium transition ${
                  dark ? "bg-ink text-white hover:bg-black" : "border border-line bg-white text-ink hover:border-ink/30"
                }`}
              >
                {p.cta || "Order now"}
                <span className={`flex h-9 w-9 items-center justify-center rounded-full transition group-hover:translate-x-0.5 ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}>→</span>
              </Link>
              <div className={`relative mt-4 space-y-1 text-center text-[14px] ${dark ? "text-ink" : "text-muted"}`}>
                {featured && spots !== null && spots > 0 && (
                  <p className="flex items-center justify-center gap-2 text-ink">
                    <span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_8px_#D4AF37]" />
                    Only {spots} spots left today
                  </p>
                )}
                <p className="flex items-center justify-center gap-1.5">
                  <Shield className="h-4 w-4" />
                  <Link href="/refund-policy" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                    Money-back guarantee
                  </Link>
                </p>
              </div>

              <p className={`relative mt-8 text-[14px] font-medium ${dark ? "text-ink" : "text-muted"}`}>
                Included
              </p>
              <ul className="relative mt-4 space-y-3">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-[16px]">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                    {i}
                  </li>
                ))}
                {p.excludes.map((i) => (
                  <li key={i} className="flex gap-3 text-[16px] text-ink/55">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center" aria-label="Not included">—</span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="relative mt-14 overflow-hidden rounded-[28px] border border-line bg-white shadow-card">
        <p className="px-5 pt-6 text-[20px] font-medium tracking-[-0.02em] md:px-8">Compare packages</p>
        <table className="mt-4 w-full table-fixed text-left text-[13px] sm:text-[15px]">
          <thead>
            <tr className="border-b border-line">
              <th className="w-[34%] px-3 py-3 font-medium text-muted sm:px-8">
                <span className="sr-only">Feature</span>
              </th>
              {site.packages.map((p) => (
                <th key={p.id} className={`px-2 py-3 text-center font-medium sm:px-4 ${p.highlighted ? "bg-lemon/15" : ""}`}>
                  <span className="block">{p.name}</span>
                  <span className="block text-[12px] font-normal text-muted sm:text-[14px]">{formatUsd(p.priceUsd)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {site.comparison.map((row) => (
              <tr key={row.label} className="border-b border-line/50 last:border-0">
                <td className="px-3 py-3 text-ink sm:px-8">{row.label}</td>
                {typeof row.values[0] === "string" && row.values.every((v) => v === row.values[0]) ? (
                  <td colSpan={row.values.length} className="px-2 py-3 text-center text-ink sm:px-4">
                    {row.values[0]} <span className="text-muted">(all packages)</span>
                  </td>
                ) : row.values.map((v, i) => (
                  <td key={i} className={`px-2 py-3 text-center sm:px-4 ${site.packages[i]?.highlighted ? "bg-lemon/15" : ""}`}>
                    {v === true ? (
                      <Check className="mx-auto h-5 w-5 text-lime" aria-label="Included" />
                    ) : v === false ? (
                      <span className="text-ink/40" aria-label="Not included">—</span>
                    ) : (
                      <span className="text-ink">{v}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t border-line px-5 py-5 text-[14px] leading-relaxed text-muted md:px-8">
          <p>
            {site.timelineNote} {site.weekendNote}
          </p>
          <p className="mt-4 font-medium text-ink">Included with every package</p>
          <ul className="mt-2 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {site.standards.map((t) => (
              <li key={t} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Made for your business", "Every concept is designed specifically for your business, based on your brief."],
          ["Transparent pricing", "One fixed price per package, paid once. No hidden fees."],
          ["Guided from brief to final files", "A project manager checks every concept before it reaches you."],
          ["You own your final logo", "Once your order is paid in full, you own your final approved logo, subject to any third-party licenses."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-[24px] border border-line bg-white p-6 shadow-card">
            <p className="flex items-center gap-2 text-[16px] font-medium">
              <Check className="h-5 w-5 shrink-0 text-lime" />
              {t}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </div>
      <p className="relative mt-8 text-center text-[15px] text-muted">Prices in US dollars, paid once. Secure checkout by Stripe.</p>
    </section>
  );
}

/* ---------------- Guarantee ---------------- */
export function Guarantee() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 md:px-10">
      <div className="relative overflow-hidden rounded-[36px] border border-line bg-white px-8 py-16 md:px-16 md:py-20">
        <div className="blob -right-32 -top-32 h-[420px] w-[420px] bg-lime/35" />
        <div className="blob -bottom-40 left-10 h-[360px] w-[360px] bg-lemon/25" />
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand text-[#0A0A0A]">
              <Shield className="h-7 w-7" />
            </span>
            <h2 className="mt-8 text-[40px] font-medium leading-[1.05] tracking-tightest md:text-[58px]">
              Not in love with your concepts? <span className="text-ink/75">That’s our risk, not yours.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-ink">
              If the first concepts don’t feel right, we keep working with the revisions included in your package. And if you’re still not happy before downloading your final files, you can request a refund under our refund policy.
            </p>
            <Link href="/refund-policy" className="mt-6 inline-block text-[16px] underline decoration-white/30 underline-offset-4 hover:decoration-white">
              Read our refund policy
            </Link>
          </div>
          <div className="space-y-4">
            <p className="text-[14px] font-medium text-ink">Secure payment</p>
            <div className="flex flex-wrap gap-2">
              {["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"].map((m) => (
                <span key={m} className="rounded-lg border border-line bg-white px-3 py-2 text-[14px] text-ink">
                  {m}
                </span>
              ))}
            </div>
            <p className="text-[15px] text-ink">Encrypted checkout, processed by Stripe.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Promises ---------------- */
export function Promises() {
  const items = [
    ["Selected designers", "Every brand is designed by a partner designer we have selected."],
    ["Revisions included", "Every package includes revisions to refine your concept."],
    ["Money-back guarantee", "Covered until you download your final files, under our refund policy."],
    ["Quality-checked", "Every concept is reviewed before it reaches you."],
    ["Made for you", "Designed specifically for your business, based on your brief."],
  ];
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <Eyebrow>Our promises</Eyebrow>
      <div className="mt-4">
        <SectionTitle>Five promises behind every brand.</SectionTitle>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map(([t, d], i) => (
          <div key={t} className="rounded-[26px] border border-line bg-white p-7 shadow-card">
            <span className="text-[14px] font-medium text-muted">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-10 text-[19px] font-medium leading-tight tracking-[-0.02em]">{t}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function Process() {
  const steps = [
    ["Tell us about your business", "Fill in a guided brief in 5 minutes: your business, your audience, the brands you love. No call needed."],
    ["Get your first concepts", "We study your market and your competitors, then deliver your first concepts within 3 business days of payment confirmation and receipt of your completed brief."],
    ["Refine, approve, launch", "Request changes with the revisions included in your package. Once approved, your final files are ready in your account."],
  ];
  return (
    <section id="how" className="scroll-mt-24 bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Eyebrow>How it works</Eyebrow>
        <div className="mt-4">
          <SectionTitle>A remarkably simple process.</SectionTitle>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <div key={t} className="relative overflow-hidden rounded-[30px] border border-line bg-paper p-8 md:p-10">
              {i === 1 && <div className="blob -right-20 -top-20 h-56 w-56 bg-lime/40" />}
              <p className="relative text-[64px] font-medium leading-none tracking-tightest text-ink/15">{i + 1}</p>
              <p className="relative mt-10 text-[24px] font-medium tracking-[-0.03em]">{t}</p>
              <p className="relative mt-3 text-[16px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <DarkButton href="#pricing">Start my brand</DarkButton>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews (hidden until you add real reviews in config/site.ts) ---------------- */
export function Reviews() {
  if (!site.reviews.length) return null;
  return (
    <section id="reviews" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <Eyebrow>Reviews</Eyebrow>
      <div className="mt-4">
        <SectionTitle>What founders say.</SectionTitle>
      </div>
      <div className="mt-14 columns-1 gap-4 md:columns-2 lg:columns-3">
        {site.reviews.map((r) => (
          <figure key={r.name + r.date} className="mb-4 break-inside-avoid rounded-[26px] border border-line bg-white p-7 shadow-card">
            <p className="tracking-[0.15em]">★★★★★</p>
            <blockquote className="mt-4 text-[16px] leading-relaxed">“{r.text}”</blockquote>
            <figcaption className="mt-5 text-[15px] text-muted">
              <strong className="text-ink">{r.name}</strong> · {r.country} · {r.date}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  const qa: [string, string][] = [
    [
      "What is included in each package?",
      `Essential (${formatUsd(site.packages[0].priceUsd)}): 1 custom logo concept, 1 revision round, high-resolution PNG and JPG files, transparent PNG files, a scalable SVG file and logo variations for light and dark backgrounds. Signature (${formatUsd(site.packages[1].priceUsd)}): 2 concepts, 2 revision rounds, everything in Essential plus a vector PDF, a brand color palette with HEX codes and a brand typography selection. Elite (${formatUsd(site.packages[2].priceUsd)}): 3 concepts, 3 revision rounds, everything in Signature plus mini brand guidelines in PDF, 1 social media profile picture, 1 social media banner and 2 professional 3D mockups. The comparison table above shows every difference.`,
    ],
    ["How long does it take to receive my first logo concepts?", `${site.timelineNote} This covers your initial concepts only, not the whole project.`],
    ["Does Noirgild work on weekends?", `No. ${site.weekendNote} You can place your order and fill in your brief at any time.`],
    ["When does the delivery timeline begin?", "Once your payment is confirmed and we have received your completed brief, with all the required information. Orders and briefs received on a weekend start being processed on the next business day."],
    ["What is included in a revision round?", "One consolidated set of feedback on your selected design direction, sent at once through your client space. A completely new creative direction is not considered a standard revision."],
    ["Which file formats will I receive?", "Every package includes high-resolution PNG and JPG files, transparent PNG files and a scalable SVG vector file, with variations for light and dark backgrounds. Signature and Elite also include a vector PDF. PNG exports show the logo itself at least 3,000 pixels wide."],
    ["Will my logo have a transparent background?", "Yes. Every package includes PNG files with a clean, truly transparent background."],
    ["Can I use my final logo commercially?", "Yes. Once your order is paid in full, you receive commercial ownership rights to your approved final logo, subject to the terms of any applicable third-party licenses."],
    ["Are font licensing costs included?", "Yes. We only use commercially licensed typography, with no hidden font licensing costs. If an optional paid font or third-party asset would require an additional license, we tell you and ask for your approval before using it."],
    ["Will I receive ownership of every proposed concept?", "No. Ownership applies to the final logo you select and approve. Concepts you don’t choose are not transferred."],
    ["When will I receive my final files?", "After you approve your final logo. The timing depends on your package, your feedback and the revision rounds you use, so we don’t set a fixed final deadline. We email you as soon as your final files are ready to download."],
    ["What happens if I need additional revisions or deliverables?", "Anything outside your package can be discussed, but it is always agreed upon and quoted separately before any work begins."],
    ["Is my payment secure?", "Yes. Payments are processed securely by Stripe, and every order is covered by our money-back guarantee until you download your final files."],
    ["What if I don’t like my logo?", "Each package includes a set number of revision rounds (1, 2 or 3). If you’re still not satisfied before downloading your final files, our refund policy has you covered."],
    ["Do I need to book a call?", "No. You fill in a guided brief online in about 5 minutes. Everything happens in your client space."],
    ["Who designs my brand?", "A partner designer we have selected, supported by a project manager who checks every concept before it reaches you."],
    ["Can I pay in installments?", "No. Each package is a one-time payment in US dollars. No subscription."],
    ["Can I get a brand for an existing business?", "Absolutely. If you’re rebranding, just mention it in your brief."],
  ];
  return (
    <section id="faq" className="mx-auto max-w-[1100px] scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <Eyebrow>FAQ</Eyebrow>
      <div className="mt-4">
        <SectionTitle>Questions, answered.</SectionTitle>
      </div>
      <div className="mt-12 divide-y divide-line rounded-[30px] border border-line bg-white shadow-card">
        {qa.map(([q, a]) => (
          <details key={q} className="group px-7 py-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-medium tracking-[-0.01em]">
              {q}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-[18px] transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Final call to action ---------------- */
export function FinalCta() {
  return (
    <section className="relative overflow-hidden px-5 py-16 text-center md:py-24">
      <div className="blob left-1/2 top-1/2 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 bg-lime/35" />
      <div className="relative mx-auto max-w-4xl">
        <h2 className="text-[48px] font-medium leading-[1] tracking-tightest md:text-[88px]">
          Your brand starts <span className="text-gradient">with your brief.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[18px] text-muted">Fill in your brief and receive your first concepts within 3 business days of payment confirmation and receipt of your completed brief. From {fromPrice}, with a money-back guarantee until you download your final files.</p>
        <div className="mt-10 flex justify-center">
          <DarkButton href="#pricing" size="lg">
            Start my brand
          </DarkButton>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-white pb-28 pt-16">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:px-10">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-xs text-[16px] text-muted">Professional logo design and brand identity for ambitious businesses.</p>
          <SocialLinks />
        </div>
        <FooterCol
          title="Explore"
          links={[
            ["Our work", "/#work"],
            ["Pricing", "/#pricing"],
            ["How it works", "/#how"],
            ["FAQ", "/#faq"],
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            ...(site.bookCallUrl ? ([["Book a call", site.bookCallUrl]] as [string, string][]) : []),
            ["Contact", `mailto:${site.contactEmail}`],
            ["Client login", "/login"],
          ]}
        />
        <FooterCol
          title="Legal"
          links={[
            ["Terms of service", "/terms"],
            ["Privacy policy", "/privacy"],
            ["Refund policy", "/refund-policy"],
          ]}
        />
      </div>
      <div className="mx-auto mt-14 flex max-w-[1400px] flex-col justify-between gap-2 border-t border-line px-5 pt-6 text-[14px] text-muted md:flex-row md:px-10">
        <p>
          © {year} {displayLegalName()}. All rights reserved.
        </p>
        {legalValue(site.legalAddress) && <p>{legalValue(site.legalAddress)}</p>}
      </div>
    </footer>
  );
}

function SocialLinks() {
  const items = [
    { name: "Instagram", url: site.socials.instagram, icon: siInstagram },
    { name: "TikTok", url: site.socials.tiktok, icon: siTiktok },
  ].filter((i) => i.url);
  if (!items.length) return null;
  return (
    <ul className="mt-6 flex items-center gap-3" aria-label="Follow us">
      {items.map((i) => (
        <li key={i.name}>
          <a
            href={i.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.brandName} on ${i.name} (opens in a new tab)`}
            title={`${i.name} · @noirgildstudio`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
              <path d={i.icon.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[14px] font-medium text-muted">{title}</p>
      <ul className="mt-4 space-y-2.5 text-[16px]">
        {links.map(([l, h]) => (
          <li key={l}>
            <a href={h} className="text-ink transition hover:text-ink">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
