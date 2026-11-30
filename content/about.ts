import type { QuickFact } from "@/components/sections/About";
import type { Img, Seo } from "@/lib/types";

import portrait from "./images/portrait.jpg";

export const about = {
  seo: {
    title: "About Wilson Birch",
    description:
      "Engineer turned developer. At Birch Labs I take apps people built themselves and make them production-ready.",
  } satisfies Seo,
  heroEyebrow: "// about",
  heroTitle: "Who's building this.",
  heroSubtitle:
    "Engineer turned developer. I take apps people built themselves and make them ready to grow.",
  portrait: {
    src: portrait,
    alt: "Self portrait, Birch Labs owner/operator Wilson Birch",
  } satisfies Img,
  /** One string per paragraph. */
  body: [
    "Mechanical engineering grad from Carleton University, former U Sports football player, now building software full-time. Easy problems are already solved. I'm searching for the hard ones. Lately that means taking apps people built themselves, often with AI tools, and making them production-ready: sign-in, payments, hosting, and keeping them running.",
  ],
  quickFacts: [
    { label: "EXPERIENCE", value: "5+ Years Software Engineering" },
    { label: "BACKGROUND", value: "Mechanical Engineering Graduate" },
    { label: "NOW", value: "Founder & engineer at Birch Labs" },
    { label: "BASED IN", value: "Ottawa, ON" },
  ] satisfies QuickFact[],
};
