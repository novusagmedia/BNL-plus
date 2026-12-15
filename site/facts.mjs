// Every fact the generated pages state lives here, once. The human-readable
// version with sources is Structure/facts.md (kept local). If a value is not
// in this file, generated pages do not say it.
//
// Hand-written pages still carry their own copy; scripts/check.mjs verifies
// their prices against OFFERS so the two cannot drift apart.

export const SITE = "https://www.bnlch.com";

export const BRAND = {
  name: "BNL Plus",
  legalEntity: "BNL PLUS",
  endorsement: "A Bluffs Nutrition Lounge Brand",
  tagline: "Structured strength for real life.",
  email: "info@bnlch.com",
  serviceArea:
    "Online coaching available across the United States, based in Scottsbluff, Nebraska.",
  scope:
    "BNL Plus provides fitness and general nutrition coaching. It does not provide medical care, injury diagnosis, rehabilitation, physical therapy, medication management, or medical nutrition therapy.",
};

export const FOUNDER = {
  name: "Elijah Robles",
  title: "Founder and Coach",
};

export const SOCIALS = [
  { label: "Instagram", handle: "@22jusslijah", url: "https://www.instagram.com/22jusslijah" },
  { label: "TikTok", handle: "@elijahromanrobles", url: "https://www.tiktok.com/@elijahromanrobles" },
  { label: "Facebook", handle: "Elijah Robles", url: "https://www.facebook.com/profile.php?id=61587408270373" },
];

// ---- Offers (Dec 2026) -----------------------------------------------------------
// The three offers that replaced the retired 16-week Body Rebuild tiers.
// Every page, the /start landing page, the assessment result and check.mjs read
// prices from here, so a price change is a one-line edit.
//
// CONFIRM = waiting on Elijah's sign-off. Change the value here, run
// `npm run generate`, and every page updates.

export const OFFERS = [
  {
    key: "coaching",
    name: "BNL 1:1 Coaching", // CONFIRM name (ACQ suggested "1:1 Transformation Coaching")
    short: "1:1 Coaching",
    price: 300,
    billing: "month",
    priceSuffix: "/month",
    badge: "Most support",
    bestFor: "You want someone checking in, adjusting your plan, and keeping you on track.",
    includes: [
      "Custom workout plan, built in Everfit",
      "Meal recommendations for your goal", // CONFIRM: or the full Nutrition Blueprint (ACQ recommends it)
      "A 1:1 session with Elijah once or twice a month",
      "Follow-ups and accountability between sessions",
      "Your plan adjusted as you progress",
    ],
    notIncluded: [],
    cta: "Start Coaching",
    // CONFIRM: Square subscription link, $300/month. Empty = button emails Elijah instead.
    checkoutUrl: "",
  },
  {
    key: "training",
    name: "Custom Training Blueprint",
    short: "Training Blueprint",
    price: 150,
    billing: "once",
    priceSuffix: "one-time",
    badge: "",
    bestFor: "You want a smart program you can follow on your own.",
    includes: [
      "Workout plan built for your goal, level, and schedule",
      "Home or gym version",
      "Delivered in the Everfit app",
      "One free revision in your first 14 days",
    ],
    notIncluded: ["No check-ins, follow-ups, or coaching"],
    cta: "Get My Training Plan",
    checkoutUrl: "", // CONFIRM: Square link, $150 one-time
  },
  {
    key: "nutrition",
    name: "Custom Nutrition Blueprint",
    short: "Nutrition Blueprint",
    price: 150,
    billing: "once",
    priceSuffix: "one-time",
    badge: "",
    bestFor: "You already train, but your eating is what is holding you back.",
    includes: [
      "Meal plan built for your calories and macros",
      "Built around foods you like and your schedule",
      "Delivered in the Everfit app",
      "One free revision in your first 14 days",
    ],
    notIncluded: ["No check-ins, follow-ups, or coaching"],
    cta: "Get My Meal Plan",
    checkoutUrl: "", // CONFIRM: Square link, $150 one-time
  },
];

export const offer = (key) => OFFERS.find((o) => o.key === key);

export const TERMS = {
  deliveryDays: 7,
  delivery: "Ready within 7 days",
  blueprintGuarantee: {
    title: "14-Day Fits-My-Life Guarantee",
    body: "If your Blueprint does not fit your schedule or your food in the first 14 days, Elijah revises it once, free.",
  },
  // CONFIRM: ACQ's suggested coaching guarantee. Set live: false to hide it everywhere.
  coachingGuarantee: {
    live: true,
    title: "30-Day Coaching Guarantee",
    body: "Complete your check-ins and follow your plan for your first 30 days. If you do not feel more confident and in control of your routine, Elijah coaches you the next month free.",
  },
  upgradeCredit: "Bought a Blueprint? Your $150 counts toward coaching if you upgrade within 30 days.",
  // CONFIRM: link to the intake (Everfit onboarding form or a form link). Empty =
  // the welcome page tells buyers Elijah will email it.
  intakeUrl: "",
  instagramDm: "Not sure which one fits? DM Elijah \u201cPLAN\u201d on Instagram.",
};

// Rows of the comparison table, in offer order: coaching, training, nutrition.
// true = included, false = not included, a string = included with that detail.
export const COMPARE = [
  ["Price", "$300 a month", "$150 one-time", "$150 one-time"],
  ["Custom workout plan", true, true, false],
  ["Custom meal plan", "Meal recom\u00ADmendations", false, true],
  ["1:1 sessions with Elijah", "1\u20132 a month", false, false],
  ["Follow-ups and accountability", true, false, false],
  ["Plan adjusted as you progress", true, false, false],
  ["Delivered in Everfit", true, true, true],
  ["Ready within 7 days", true, true, true],
  ["Guarantee", "30-day coaching guarantee", "14-day free revision", "14-day free revision"],
];

// Real client testimonials ONLY, each with written permission (a saved "YES" text
// is enough). The testimonials section renders nothing while this is empty.
// { name: "Jessica R.", detail: "Gering, NE", quote: "…", result: "", photo: "" }
export const TESTIMONIALS = [];

// Analytics IDs. Empty = that tracker is not loaded. Vercel Analytics is always on.
export const TRACKING = {
  metaPixelId: "", // CONFIRM: Meta Pixel ID
  ga4Id: "", // CONFIRM: GA4 measurement ID (G-XXXXXXX)
};

export const usd = (n) => "$" + n.toLocaleString("en-US");
export const word = (n) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] ?? String(n);

// Phrases the brand never uses (client brand system, recap sheet v5).
export const NEVER_WRITE = [
  "slay demons",
  "dark side of greatness",
  "best version of yourself",
  "hunt hard",
  "master discipline",
  "become unstoppable",
  "built different",
  "legacy",
  "attack hard",
  "next gen",
];
