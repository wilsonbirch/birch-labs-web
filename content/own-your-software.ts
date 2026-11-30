import type { Seo } from "@/lib/types";

export const ownYourSoftware = {
  seo: {
    title: "Turn the App You Built with AI into Production Software",
    description:
      "You built it with AI tools and people use it. Now logins, hosting and bugs are slowing you down. I make it production-ready and keep it running, and the code stays yours.",
  } satisfies Seo,
  heroEyebrow: "// own your software",
  heroTitle: "You built it. I'll make it hold up.",
  heroSubtitle:
    "Your app works and people use it. Then come the logins, the hosting, the bug at 11pm. I make it production-ready and keep it running. The code stays yours.",
  heroPrimaryButtonText: "Talk it through →",

  problemEyebrow: "// the problem",
  problemHeading: "It works. Until more people use it.",
  /** One string per paragraph. */
  problemBody: [
    "AI tools got you from an idea to something people actually use. That's the hard part, and you did it.",
    "Where projects stall is the last stretch: sign-in across groups, payments, security, hosting, deploys, and what happens when it breaks months later. I get it across the line and keep it running. You keep the code.",
  ],

  ctaEyebrow: "// let's talk",
  ctaHeading: "Built something people use?",
  ctaBody:
    "Tell me what you built, who's using it and what's breaking. I'll reply within 48 hours with honest thoughts on what to do next.",
  ctaButtonText: "Talk it through →",
};
