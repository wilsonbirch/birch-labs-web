import { ContactForm } from "@/components/sections/ContactForm";
import { Chip } from "@/components/ui/Chip";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import type { ContactTopic } from "@/lib/contact-schema";

/**
 * Heading, intro and the contact form. /contact (h1, full size) adds the
 * availability chip. The home page's front face (h2, compact) shows the tagline
 * and one friendly line instead;
 * the face is pinned to one screen height, so it must fit short phones or the
 * Send button would sit unreachably below the fold while the card is pinned).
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
    <div className={compact ? "space-y-6" : "space-y-10"}>
      {compact ? (
        <div>
          <Heading className="font-display text-2xl leading-[1.0] sm:text-4xl">{site.tagline}</Heading>
          <p className="mt-3 text-base leading-relaxed sm:text-lg">{contact.compactIntro}</p>
        </div>
      ) : (
        <div>
          <Chip tone="outline" className="mb-8 text-balance">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]"
            />
            {site.availability}
          </Chip>
          <Heading className="font-display text-5xl leading-[1.0] sm:text-6xl lg:text-7xl">
            {contact.heading}
          </Heading>
          <p className="mt-4 text-lg text-[color:var(--color-ink-muted)]">{contact.intro}</p>
        </div>
      )}
      <ContactForm
        successMessage={contact.successMessage}
        initialTopic={initialTopic}
        showTopic={!compact}
        messageRows={compact ? 3 : 6}
      />
    </div>
  );
}
