import type { Seo } from "@/lib/types";

export const contact = {
  seo: {
    title: "Start a project",
    description:
      "Tell me what you built and what's getting in the way. Short messages welcome. I reply within 48 hours.",
  } satisfies Seo,
  /** Shown under the tagline on /contact and the home page's form. */
  intro: "Have a project and don't know what's next? Builder to builder, let's chat!",
  successMessage: "Got it, thanks! I'll be in touch soon.",
} as const;
