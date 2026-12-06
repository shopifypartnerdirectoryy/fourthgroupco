import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Headphones, Mic2, SlidersHorizontal } from "lucide-react";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PILLARS } from "@/data/agency";

const BASE_URL = "https://fourthgroupco.lovable.app";
const AUDIOBOOK_SERVICE = PILLARS.flatMap((pillar) => pillar.services).find((service) => service.id === "audiobook");

const PROCESS = [
  "Manuscript review and preparation",
  "Narration planning",
  "Narrator selection and casting",
  "Recording coordination",
  "Audio editing and mastering",
  "Quality assurance",
  "Final delivery and distribution preparation",
];

const FAQS = [
  { q: "What manuscript files do you need?", a: "File format and preparation requirements are confirmed for each project before production begins. Share the manuscript stage and format in your proposal request." },
  { q: "Can I choose the narrator?", a: "Narration planning and narrator casting are part of the production service. We discuss the voice and available options with you as the project is scoped." },
  { q: "How long does production take?", a: "Timing depends on the manuscript length, narration plan, recording schedule, and revision needs. Dates are confirmed in the written proposal rather than promised in advance." },
  { q: "Do you edit and master the audio?", a: "Yes. Editing, mastering, and quality assurance are included in the documented production scope. The Professional Production tier also lists retail mastering." },
  { q: "Who is responsible for rights and permissions?", a: "Authors must confirm they hold the rights to the manuscript and any materials provided for production. Obtain permission for third-party material before it is recorded." },
  { q: "Do you distribute the audiobook?", a: "We prepare audio for distribution and the Professional Production tier includes platform-submission support. Each retailer or distributor controls its own review and acceptance." },
  { q: "How do royalties work?", a: "Royalty terms are set by the distribution platform and the rights holder's agreements. Production does not guarantee royalties, sales, or platform acceptance." },
  { q: "What revisions are included?", a: "The written proposal sets the revision and pickup process for the audiobook. The general service terms include one round of revisions for creative deliverables unless a service states otherwise." },
  { q: "What files do I receive?", a: "Final delivery requirements and file handoff are agreed in the proposal, based on the selected production scope and destination platform." },
];

export const Route = createFileRoute("/audiobook-production")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: `${BASE_URL}/audiobook-production` }],
    meta: [
      { title: "Audiobook Production for Authors | Fourth Group & Co" },
      { name: "description", content: "Plan, cast, coordinate, edit, master, and prepare your book for audio with Fourth Group & Co's author-focused audiobook production service." },
      { property: "og:title", content: "Audiobook Production for Authors | Fourth Group & Co" },
      { property: "og:description", content: "A structured, author-focused route from manuscript to professionally prepared audiobook." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${BASE_URL}/audiobook-production` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Audiobook Production",
          serviceType: "Audiobook production for authors",
          provider: { "@type": "Organization", name: "Fourth Group & Co", url: BASE_URL },
          url: `${BASE_URL}/audiobook-production`,
          description: "Narration planning and casting, recording coordination, audio editing, mastering, quality assurance, and distribution preparation.",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Marketing Services", item: `${BASE_URL}/marketing-services` },
            { "@type": "ListItem", position: 3, name: "Audiobook Production", item: `${BASE_URL}/audiobook-production` },
          ],
        }),
      },
    ],
  }),
  component: AudiobookProductionPage,
});

function AudiobookProductionPage() {
  if (!AUDIOBOOK_SERVICE) {
    return <PageShell><PageHeader kicker="Audiobook Production" title="Bring Your Book to Life Through Audio." intro="Professional audiobook production for authors." /></PageShell>;
  }

  return (
    <PageShell>
      <PageHeader
        kicker="Audiobook Production"
        title="Bring Your Book to Life Through Audio."
        intro="Transform your manuscript into a professionally produced audiobook with a structured production process designed around your book, audience and creative vision."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_.9fr] md:items-center md:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Why audiobook?</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Make your story ready for listening.</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">Audio gives readers another way to experience a book—during a commute, a walk, or a quiet evening. We help authors plan the narration and production steps that turn a manuscript into an audio edition prepared for its intended destination.</p>
        </div>
        <div className="grid gap-px border border-border bg-border sm:grid-cols-3 md:grid-cols-1">
          {[
            { icon: Mic2, title: "Narration", text: "Voice planning and narrator casting shaped around the manuscript." },
            { icon: SlidersHorizontal, title: "Production", text: "Recording coordination, editing, mastering, and quality checks." },
            { icon: Headphones, title: "Preparation", text: "Final audio delivery and distribution preparation within the agreed scope." },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="bg-background p-5">
              <Icon aria-hidden="true" className="size-5 text-primary" />
              <h3 className="mt-3 font-serif text-lg">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Our Production Process</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Seven steps, clearly scoped.</h2>
          </div>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, index) => (
              <li key={step} className="flex min-h-32 gap-4 border-t border-border bg-background p-5">
                <span className="font-serif text-2xl text-primary">{String(index + 1).padStart(2, "0")}</span>
                <span className="pt-1 text-sm leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Audiobook Packages</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Choose a production scope.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Each tier is quoted to the manuscript and project needs. No package price or deliverable beyond the current service details is assumed here.</p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {AUDIOBOOK_SERVICE.prices.map((tier) => (
            <article key={tier.label} className="flex flex-col border border-border bg-card p-6 text-card-foreground">
              <h3 className="font-serif text-2xl leading-tight">{tier.label}</h3>
              <p className="mt-4 font-serif text-xl text-primary">{tier.price}</p>
              {tier.detail ? <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{tier.detail}</p> : null}
              <Button asChild variant="outline" className="mt-7 h-11 rounded-none">
                <Link to="/campaign-proposal" search={{ interest: `${tier.label} audiobook production` }}>Request proposal <ArrowRight /></Link>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Narration Options</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight">Find the right voice for the book.</h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/75">Narration planning and casting are part of the production service. We discuss voice, tone, and available narrator options as we scope the manuscript and intended audience.</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Distribution Preparation</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight">Prepare the audio for its next step.</h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/75">Audio is prepared with the intended retailer or distributor specifications in mind. Platform-submission support appears in the Professional Production scope; each platform makes its own acceptance and royalty decisions.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 md:py-20">
        <div className="border-l-2 border-primary pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Audio Samples</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight">Listen to approved production work.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">No authorized audiobook samples are available to share here yet. We will feature genuine samples only when the rights holder has approved them.</p>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Frequently Asked Questions</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Audiobook production, clearly explained.</h2>
          <Accordion type="single" collapsible className="mt-7">
            {FAQS.map((item, index) => (
              <AccordionItem key={item.q} value={`audio-${index}`}>
                <AccordionTrigger className="text-left font-serif text-lg">{item.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 text-center md:py-20">
        <Check aria-hidden="true" className="mx-auto size-6 text-primary" />
        <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Let's Discuss Your Audiobook Project.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">Share your manuscript stage, desired format, and the production support you need. We will scope the next step before work begins.</p>
        <Button asChild size="lg" className="mt-7 h-12 rounded-none">
          <Link to="/campaign-proposal" search={{ interest: "Audiobook Production Services" }}>Request an Audiobook Production Proposal <ArrowRight /></Link>
        </Button>
      </section>
    </PageShell>
  );
}