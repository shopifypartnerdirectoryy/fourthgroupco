import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageShell, PageHeader } from "@/components/page-shell";
import { Button } from "@/components/ui/button";

const BASE_URL = "https://fourthgroupco.lovable.app";
const TITLE = "Book-to-Screen Assessment | Fourth Group & Co";
const DESCRIPTION = "Explore story assessment, adaptation potential, pitch materials, and rights-aware preparation for film and television conversations.";

const STEPS = [
  ["Initial assessment", "Review the central story, audience, character journeys, and the elements that may translate to screen."],
  ["Narrative positioning", "Clarify the premise and adaptation angle without changing the author's ownership or rights."],
  ["Presentation materials", "Where agreed, prepare an adaptation synopsis, pitch deck, or other materials for industry conversations."],
  ["Next-step options", "Discuss appropriate submission opportunities and introductions only where available and authorized."],
];

export const Route = createFileRoute("/screen-adaptation")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: `${BASE_URL}/screen-adaptation` }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${BASE_URL}/screen-adaptation` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Book-to-Screen Assessment and Preparation",
          serviceType: "Story assessment and adaptation presentation support",
          provider: { "@type": "Organization", name: "Fourth Group & Co", url: BASE_URL },
          url: `${BASE_URL}/screen-adaptation`,
          description: DESCRIPTION,
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHeader
        kicker="Publishing & Screen Opportunities"
        title="Explore the screen potential of your story."
        intro="Fourth Group & Co helps authors assess narrative and adaptation potential, prepare presentation materials, and understand possible next steps—without promising representation or a deal."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Initial Story Assessment</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Start with the story itself.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">An assessment considers the narrative engine, character development, central conflict, audience, and screen adaptation considerations. It helps identify what may need further preparation; it is not an industry endorsement.</p>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, detail], index) => (
            <li key={title} className="border-t border-border bg-card p-5">
              <span className="font-serif text-2xl text-primary">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Know the Difference</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Assessment is a beginning, not a promise.</h2>
          </div>
          <div className="mt-9 grid gap-px border border-border bg-border md:grid-cols-3">
            {[
              ["Assessment", "An editorial review of story structure, characters, audience, and adaptation considerations."],
              ["Packaging and pitching", "Optional preparation of synopses, pitch decks, or presentation materials for a defined project scope."],
              ["Representation or a deal", "Separate professional arrangements and industry decisions. Assessment does not provide representation or secure an adaptation."],
            ].map(([title, detail]) => (
              <article key={title} className="bg-background p-6">
                <h3 className="font-serif text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-6 flex max-w-3xl items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />Authors retain their rights. A producer, agent, publisher, or platform makes its own decisions; no outcome is guaranteed.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-16 text-center md:py-20">
        <h2 className="font-serif text-3xl leading-tight md:text-4xl">Ready to discuss your story?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">Share your book and goals in a project proposal, or explore the author-created pitch library.</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 rounded-none"><Link to="/campaign-proposal" search={{ interest: "Book-to-Screen Packaging" }}>Submit Your Story for Assessment <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-none"><Link to="/movie-adaptation">Explore the Screen Pitch Library</Link></Button>
        </div>
      </section>
    </PageShell>
  );
}