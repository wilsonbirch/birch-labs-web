import { ContactForm } from "@/components/sections/ContactForm";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

/**
 * Tagline, one friendly line and the contact form: the same on /contact (h1) and the
 * home page's front face (h2, compact). Compact shortens the message box (3 rows
 * instead of 6), because that face is pinned to one screen height and must fit
 * short phones, or Send would sit unreachably below the fold.
 */
export function ContactPanel({
  headingAs: Heading,
  compact = false,
}: {
  headingAs: "h1" | "h2";
  compact?: boolean;
}) {
  return (
    <div className="space-y-6">
      <div>
        <Heading className="font-display text-2xl leading-[1.0] sm:text-4xl">{site.tagline}</Heading>
        <p className="mt-3 text-base leading-relaxed sm:text-lg">{contact.intro}</p>
      </div>
      <ContactForm
        successMessage={contact.successMessage}
        messageRows={compact ? 3 : 6}
      />
    </div>
  );
}
