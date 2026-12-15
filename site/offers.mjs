// Offer cards, comparison table and guarantee block. Rendered from OFFERS /
// TERMS / COMPARE in facts.mjs and written into every page that sells
// (index, plans, start) by scripts/build.mjs, between these markers:
//
//   <!-- ============ OFFERS ============ --> … <!-- ============ /OFFERS ============ -->
//   <!-- ============ COMPARE ============ --> … <!-- ============ /COMPARE ============ -->
//   <!-- ============ GUARANTEE ============ --> … <!-- ============ /GUARANTEE ============ -->
//
// Edit the facts, not the pages: `npm run generate` rewrites these blocks.

import { BRAND, OFFERS, TERMS, COMPARE, TESTIMONIALS, usd } from "./facts.mjs";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Square link when it exists; until then the button emails Elijah so no click is lost. */
export function checkoutHref(o) {
  if (o.checkoutUrl) return o.checkoutUrl;
  const subject = encodeURIComponent(`BNL Plus: ${o.name}`);
  const body = encodeURIComponent(`Hi Elijah, I'd like to start the ${o.name} (${usd(o.price)} ${o.billing === "month" ? "a month" : "one-time"}).`);
  return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
}

const priceLine = (o, size = "text-5xl") =>
  `<p class="mt-4 font-display font-extrabold display-tight text-black ${size}">${usd(o.price)}<span class="ml-1.5 font-body text-base font-semibold tracking-normal text-stone">${esc(o.priceSuffix)}</span></p>`;

function card(o) {
  const featured = o.key === "coaching";
  const border = featured ? "border-2 border-black md:-mt-4 md:pb-11 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]" : "border border-line";
  const order = featured ? "order-first md:order-none" : "";
  const badge = o.badge
    ? `\n    <span class="absolute -top-3 left-6 bg-black text-white text-[0.65rem] font-semibold tracking-[0.14em] uppercase px-3 py-1 rounded-sm">${esc(o.badge)}</span>`
    : "";
  const inc = o.includes
    .map((t) => `      <li class="flex gap-3 py-3 border-b border-line text-[0.93rem] leading-snug text-ink"><span class="font-display font-bold text-black" aria-hidden="true">&#10003;</span><span>${esc(t)}</span></li>`)
    .join("\n");
  const exc = o.notIncluded
    .map((t) => `      <li class="flex gap-3 py-3 border-b border-line text-[0.93rem] leading-snug text-stone"><span aria-hidden="true">&ndash;</span><span>${esc(t)}</span></li>`)
    .join("\n");
  const btn = featured ? "btn-primary" : "btn-secondary";
  return `  <article id="offer-${o.key}" class="relative bg-white rounded-md p-7 flex flex-col ${border} ${order}" aria-labelledby="offer-${o.key}-name">${badge}
    <p class="eyebrow ${featured ? "text-black" : "text-stone"}">${esc(o.short)}</p>
    <h3 id="offer-${o.key}-name" class="mt-3 font-display font-extrabold display-tight text-black text-[1.6rem]">${esc(o.name)}</h3>
    ${priceLine(o)}
    <p class="mt-4 text-[0.93rem] leading-[1.6] text-graphite"><span class="font-semibold text-ink">Best for:</span> ${esc(o.bestFor)}</p>
    <ul class="mt-6 border-t border-line flex-1">
${inc}${exc ? "\n" + exc : ""}
    </ul>
    <p class="mt-5 text-[0.8rem] text-stone">${esc(TERMS.delivery)} &middot; Delivered in the Everfit app</p>
    <a href="${esc(checkoutHref(o))}" class="btn ${btn} mt-4 w-full" data-offer="${o.key}" data-checkout>${esc(o.cta)}</a>
  </article>`;
}

/** The three cards. DOM order training / coaching / nutrition puts coaching in the
 *  middle on desktop; `order-first` puts it on top on phones. */
export function offerCards() {
  const byKey = Object.fromEntries(OFFERS.map((o) => [o.key, o]));
  const cards = ["training", "coaching", "nutrition"].map((k) => card(byKey[k])).join("\n");
  return `<!-- ============ OFFERS ============ -->
<div class="grid md:grid-cols-3 gap-6 md:gap-5 items-stretch md:pt-4">
${cards}
</div>
<div class="mt-8 flex flex-col items-center gap-2 text-center">
  <p class="text-[0.9rem] font-semibold text-ink">${esc(TERMS.upgradeCredit)}</p>
  <p class="text-[0.85rem] text-stone"><a class="underline underline-offset-4 hover:text-black" href="https://www.instagram.com/22jusslijah" rel="noopener" target="_blank" data-track="instagram_dm">${esc(TERMS.instagramDm)}</a></p>
</div>
<!-- ============ /OFFERS ============ -->`;
}

const cell = (v) => {
  if (v === true) return `<span class="font-display font-bold text-black" aria-label="Included">&#10003;</span>`;
  if (v === false) return `<span class="text-line" aria-label="Not included">&mdash;</span>`;
  return `<span class="text-ink">${esc(v)}</span>`;
};

export function compareTable() {
  const cols = ["coaching", "training", "nutrition"].map((k) => OFFERS.find((o) => o.key === k));
  const rows = COMPARE.map((r) => {
    const vals = r.slice(1).map((v, i) => (r[0] === "Guarantee" && i === 0 && !TERMS.coachingGuarantee.live ? false : v));
    return `      <tr class="border-b border-line">
        <th scope="row" class="sticky left-0 bg-white text-left font-medium text-ink py-3 pr-2 md:pr-4 text-[0.8rem] md:text-[0.88rem] leading-snug w-[34%] md:w-auto">${esc(r[0])}</th>
${vals.map((v, i) => `        <td class="py-3 px-1.5 md:px-3 text-center text-[0.78rem] md:text-[0.88rem] leading-snug${i === 0 ? " bg-canvas" : ""}">${cell(v)}</td>`).join("\n")}
      </tr>`;
  }).join("\n");
  return `<!-- ============ COMPARE ============ -->
<div class="overflow-x-auto" role="region" aria-label="Compare the three plans" tabindex="0">
  <table class="w-full min-w-[340px] table-fixed md:table-auto border-t border-line">
    <thead>
      <tr class="border-b border-black">
        <th scope="col" class="sticky left-0 bg-white text-left py-4 pr-2 w-[34%] md:w-auto"><span class="sr-only">Feature</span></th>
${cols.map((o, i) => `        <th scope="col" class="py-4 px-1.5 md:px-3 text-center font-display font-extrabold text-black text-[0.82rem] md:text-[0.95rem] leading-tight${i === 0 ? " bg-canvas" : ""}">${esc(o.short)}</th>`).join("\n")}
      </tr>
    </thead>
    <tbody>
${rows}
    </tbody>
  </table>
</div>
<!-- ============ /COMPARE ============ -->`;
}

export function guaranteeBlock() {
  const items = [TERMS.blueprintGuarantee, ...(TERMS.coachingGuarantee.live ? [TERMS.coachingGuarantee] : [])];
  const seal = `<svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true"><circle cx="22" cy="22" r="20.5" stroke="#000" stroke-width="1.5"/><circle cx="22" cy="22" r="15.5" stroke="#000" stroke-width="1" stroke-dasharray="2 3"/><path d="M15.5 22.5l4.2 4.2 8.8-9.4" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `<!-- ============ GUARANTEE ============ -->
<div class="grid ${items.length > 1 ? "md:grid-cols-2" : ""} gap-5">
${items
  .map(
    (g) => `  <div class="bg-white border border-line rounded-md p-7 flex gap-5 items-start">
    <div class="shrink-0">${seal}</div>
    <div>
      <h3 class="font-display font-extrabold text-black text-xl">${esc(g.title)}</h3>
      <p class="mt-2 text-[0.95rem] leading-[1.65] text-graphite">${esc(g.body)}</p>
    </div>
  </div>`,
  )
  .join("\n")}
</div>
<!-- ============ /GUARANTEE ============ -->`;
}

/** Renders nothing until real, permissioned testimonials exist in facts.mjs. */
export function testimonialsBlock() {
  const items = TESTIMONIALS.filter((t) => t.quote && t.name);
  if (!items.length) return `<!-- ============ TESTIMONIALS ============ -->\n<!-- ============ /TESTIMONIALS ============ -->`;
  const cards = items
    .map(
      (t) => `    <figure class="bg-white border border-line rounded-md p-7 flex flex-col">
      <blockquote class="text-[1rem] leading-[1.7] text-ink flex-1">&ldquo;${esc(t.quote)}&rdquo;</blockquote>${t.result ? `\n      <p class="mt-4 text-[0.85rem] font-semibold text-black">${esc(t.result)}</p>` : ""}
      <figcaption class="mt-5 flex items-center gap-3">${t.photo ? `<img src="${esc(t.photo)}" alt="" class="w-10 h-10 rounded-full object-cover" loading="lazy" />` : ""}<span class="text-[0.85rem] font-semibold text-ink">${esc(t.name)}</span>${t.detail ? `<span class="text-[0.85rem] text-stone">${esc(t.detail)}</span>` : ""}</figcaption>
    </figure>`,
    )
    .join("\n");
  return `<!-- ============ TESTIMONIALS ============ -->
<section class="bg-canvas border-y border-line" aria-labelledby="testimonials-heading">
  <div class="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
    <p class="eyebrow text-stone mb-5">From Elijah&rsquo;s clients</p>
    <h2 id="testimonials-heading" class="font-display font-extrabold display-tight text-black text-3xl md:text-[2.6rem]">Real people. Real schedules.</h2>
    <div class="mt-10 grid md:grid-cols-3 gap-5">
${cards}
    </div>
    <p class="mt-6 text-[0.78rem] text-stone">Shared with permission. Individual results vary.</p>
  </div>
</section>
<!-- ============ /TESTIMONIALS ============ -->`;
}

/** Compact offer list for the dark final CTA. */
export function offersMini() {
  const order = ["coaching", "training", "nutrition"].map((k) => OFFERS.find((o) => o.key === k));
  const rows = order
    .map(
      (o) => `  <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 py-5 border-b border-white/15">
    <div class="flex-1 text-left">
      <p class="font-display font-extrabold text-white text-xl">${esc(o.name)}</p>
      <p class="mt-1 text-[0.9rem] text-[#bdbdbd]">${usd(o.price)} ${o.billing === "month" ? "a month" : "one-time"} &middot; ${esc(TERMS.delivery.toLowerCase())}</p>
    </div>
    <a href="${esc(checkoutHref(o))}" class="btn ${o.key === "coaching" ? "btn-invert" : "border-white/60 text-white hover:bg-white hover:text-black"} sm:min-w-[13rem]" data-offer="${o.key}" data-checkout>${esc(o.cta)}</a>
  </div>`,
    )
    .join("\n");
  return `<!-- ============ OFFERS_MINI ============ -->
<div class="border-t border-white/15">
${rows}
</div>
<!-- ============ /OFFERS_MINI ============ -->`;
}

/** Post-checkout actions on /welcome: the intake button and the upgrade offer. */
export function welcomeActions() {
  const coaching = OFFERS.find((o) => o.key === "coaching");
  const intake = TERMS.intakeUrl
    ? `<a href="${esc(TERMS.intakeUrl)}" class="btn btn-primary w-full sm:w-auto px-10" data-track="intake_open">Complete My Intake</a>`
    : `<p class="text-[0.95rem] leading-[1.7] text-ink font-semibold">Watch your email. Elijah will send your intake form and your Everfit invite to the email you used at checkout.</p>`;
  return `<!-- ============ WELCOME_ACTIONS ============ -->
<div class="mt-8">
  ${intake}
</div>
<div data-for="blueprint" class="hidden mt-12 bg-canvas border border-line rounded-md p-7">
  <p class="eyebrow text-stone">Want Elijah in your corner?</p>
  <p class="mt-3 font-display font-extrabold display-tight text-black text-2xl">Your $150 counts toward coaching.</p>
  <p class="mt-3 text-[0.95rem] leading-[1.7] text-graphite">Upgrade to ${esc(coaching.name)} within 30 days and the $150 you just paid counts toward it. You get sessions with Elijah, follow-ups, and a plan that is adjusted as you progress.</p>
  <a href="${esc(checkoutHref(coaching))}" class="btn btn-secondary mt-6" data-offer="coaching" data-checkout>Upgrade to Coaching</a>
</div>
<!-- ============ /WELCOME_ACTIONS ============ -->`;
}

/** Service + OfferCatalog JSON-LD for /plans, with prices from OFFERS. */
export function offerSchema() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "BNL Plus custom plans and 1:1 coaching",
      serviceType: "Online fitness and general nutrition coaching",
      provider: { "@type": "Organization", name: "BNL Plus", url: "https://www.bnlch.com/" },
      areaServed: "US",
      url: "https://www.bnlch.com/plans",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "BNL Plus plans",
        itemListElement: OFFERS.map((o) => ({
          "@type": "Offer",
          name: o.name,
          description: o.bestFor,
          price: String(o.price),
          priceCurrency: "USD",
          ...(o.billing === "month"
            ? { priceSpecification: { "@type": "UnitPriceSpecification", price: String(o.price), priceCurrency: "USD", unitCode: "MON", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } }
            : {}),
          url: `https://www.bnlch.com/plans#offer-${o.key}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bnlch.com/" },
        { "@type": "ListItem", position: 2, name: "Plans & Pricing", item: "https://www.bnlch.com/plans" },
      ],
    },
  ];
  return `<!-- ============ OFFER_SCHEMA ============ -->
<script type="application/ld+json">
${JSON.stringify(data, null, 2)}
</script>
<!-- ============ /OFFER_SCHEMA ============ -->`;
}

export const BLOCKS = {
  OFFER_SCHEMA: offerSchema,
  WELCOME_ACTIONS: welcomeActions,
  OFFERS_MINI: offersMini,
  TESTIMONIALS: testimonialsBlock,
  OFFERS: offerCards,
  COMPARE: compareTable,
  GUARANTEE: guaranteeBlock,
};
