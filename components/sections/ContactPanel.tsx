import { ContactForm } from "@/components/sections/ContactForm";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import type { ContactTopic } from "@/lib/contact-schema";

/**
 * Tagline, one friendly line and the contact form: the same on /contact (h1) and the
 * home page's front face (h2, compact). Compact hides the topic picker and shortens
 * the message box, because that face is pinned to one screen height and must fit
 * short phones, or Send would sit unreachably below the fold.
 */
export function ContactPanel({
  headingAs: Heading,
  compact = false,
  initialTopic,
}: {
  headingAs: "h1" | "h2";
  compact?: boolean;
  initialTopic?: ContactTopic;
}) {
  return (
    <div className="space-y-6">
      <div>
        <Heading className="font-display text-2xl leading-[1.0] sm:text-4xl">{site.tagline}</Heading>
        <p className="mt-3 text-base leading-relaxed sm:text-lg">{contact.intro}</p>
      </div>
      <ContactForm
        successMessage={contact.successMessage}
        initialTopic={initialTopic}
        showTopic={!compact}
        messageRows={compact ? 3 : 6}
      />
    </div>
  );
}
