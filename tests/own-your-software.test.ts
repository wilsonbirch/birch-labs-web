import { describe, expect, it } from "vitest";

import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { home } from "@/content/home";
import { ownYourSoftware } from "@/content/own-your-software";
import { site } from "@/content/site";
import { allProjects } from "@/content/projects";
import { work } from "@/content/work";
import { isContactTopic } from "@/lib/contact-schema";
import { llmsFullTxt, llmsTxt } from "@/lib/llms";
import { pages } from "@/lib/pages";
import { ownYourSoftwareGraph, projectsGraph, siteGraph } from "@/lib/structured-data";

// Pricing is quoted per client, never published. Matches amounts, not the word "price".
const PRICE = /[$€£]\s?\d|\b\d[\d,.]*\s?(k|CAD|USD)\b/i;

describe("/own-your-software", () => {
  it("is registered and in the nav", () => {
    expect(pages.find((p) => p.path === "/own-your-software")?.navLabel).toBe("Own your software");
  });

  it("sends its calls to action to a contact topic that exists", () => {
    expect(isContactTopic("own-your-software")).toBe(true);
  });

  it("is the default contact topic, which the home page's compact form sends", () => {
    expect(contact.topics[0].value).toBe("own-your-software");
  });

  it("describes the service in one JSON-LD node, with no offer list", () => {
    expect(ownYourSoftwareGraph()).toEqual({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://birchlabs.ca/own-your-software#service",
      name: ownYourSoftware.seo.title,
      serviceType: "Taking apps to production and keeping them running",
      description: ownYourSoftware.seo.description,
      url: "https://birchlabs.ca/own-your-software",
      provider: { "@id": "https://birchlabs.ca/#business" },
      areaServed: [
        { "@type": "Country", name: "Canada" },
        { "@type": "Country", name: "United States" },
      ],
    });
  });
});

describe("site copy", () => {
  const copy = [home, site, ownYourSoftware, about, work, contact];

  it("publishes no prices or full stack in the page copy or any JSON-LD", () => {
    for (const amount of ["$4,500", "from $25k", "25k", "4500 CAD", "1,500 USD"]) expect(amount).toMatch(PRICE);
    // allProjects includes drafts, so draft copy is checked before it ships.
    for (const content of [...copy, allProjects, siteGraph(), ownYourSoftwareGraph(), projectsGraph(allProjects)]) {
      const text = JSON.stringify(content);
      expect(text).not.toMatch(PRICE);
      expect(text).not.toMatch(/full[- ]?stack/i);
    }
  });

  it("says nothing about prices or full stack in llms.txt or llms-full.txt", () => {
    const text = llmsTxt() + llmsFullTxt();
    expect(text).not.toMatch(PRICE);
    expect(text).not.toMatch(/full[- ]?stack/i);
  });

  it("no longer offers the AI assistant anywhere", () => {
    expect(isContactTopic("ai-assistant")).toBe(false);
    const text = JSON.stringify([...copy, allProjects, siteGraph()]) + llmsTxt() + llmsFullTxt();
    expect(text).not.toMatch(/ai[- ]assistant|fit score/i);
  });

  it("leads llms.txt with the narrative and the pitch", () => {
    expect(llmsTxt()).toContain(`> ${site.tagline} ${site.pitch}`);
  });

  it("sends the home hero buttons to registered pages", () => {
    const paths = pages.map((p) => p.path);
    expect(paths).toContain(home.heroPrimaryHref);
    expect(paths).toContain(home.heroSecondaryHref);
  });
});
