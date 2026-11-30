import type { Seo } from "@/lib/types";

export const contact = {
  seo: {
    title: "Start a project",
    description:
      "Tell me what you built and what's getting in the way. Short messages welcome. I reply within 48 hours.",
  } satisfies Seo,
  heading: "Start a project",
  /** The home page's front face shows this under the tagline, instead of the heading and intro. */
  compactIntro: "Have a project and don't know what's next? Builder to builder, let's chat!",
  intro:
    "Tell me what you've built, who's using it and what's getting in the way. I'll follow up with honest thoughts and next steps.",
  successMessage: "Got it, thanks! I'll be in touch soon.",
  topicLabel: "What are you after?",
  /** The first topic is the default. `?topic=<value>` on /contact preselects one. */
  topics: [
    { value: "own-your-software", label: "Get my app production-ready" },
    { value: "project", label: "A new software project" },
    { value: "other", label: "Something else" },
  ],
} as const;
