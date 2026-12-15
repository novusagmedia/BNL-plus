// Cross-link targets, defined once. Guides pass these into `related`; change a
// destination here and every guide that points at it updates.

export const R_PLANS = {
  kind: "Pricing",
  href: "/plans",
  title: "Plans and pricing",
  blurb: "1:1 Coaching, a Training Blueprint, or a Nutrition Blueprint, side by side.",
};

export const R_ASSESSMENT = {
  kind: "Free tool",
  href: "/restart-assessment",
  title: "The Restart Assessment",
  blurb: "Find your likely training level, your biggest constraint, and the plan that fits.",
};

export const R_FOUNDER = {
  kind: "Founder",
  href: "/founder",
  title: "Elijah's 16-week rebuild",
  blurb: "The rebuild behind BNL Plus, including what it does not promise you.",
};

export const R_FAQ = {
  kind: "FAQ",
  href: "/faq",
  title: "Questions about the plans",
  blurb: "Delivery, equipment, nutrition, coaching, guarantees, and upgrading.",
};

// Guides, for guide-to-guide links.
export const G_COST = {
  kind: "Guide",
  href: "/guides/personal-trainer-cost",
  title: "How much does a personal trainer cost?",
  blurb: "Per session, per month, and how online coaching is priced differently.",
};

export const G_RESTART = {
  kind: "Guide",
  href: "/guides/start-working-out-again",
  title: "How to start working out again",
  blurb: "A first four weeks built to survive a busy schedule, not a perfect one.",
};

export const G_RECOMP = {
  kind: "Guide",
  href: "/guides/body-recomposition-workout-plan",
  title: "A body recomposition workout plan",
  blurb: "How to lose fat and build muscle at the same time, with a sample week.",
};
