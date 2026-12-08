import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { LeadershipCards, SectionIntro, WhyGrid } from "@/components/agency";

const BASE_URL = "https://fourthgroupco.lovable.app";
const TITLE = "About Fourth Group & Co | Author Marketing and Publishing Support";
const DESCRIPTION = "Learn how Fourth Group & Co supports authors through book marketing, publishing guidance, author branding, audiobook production, and screen preparation.";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: `${BASE_URL}/about` }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${BASE_URL}/about` },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHeader
        kicker="About Fourth Group & Co"
        title="Author marketing, publishing support, and audiobook production."
        intro="A practical creative partner for authors developing their publishing presence and planning what comes next for their books."
      />
      <section className="mx-auto max-w-4xl space-y-5 px-5 py-16 text-sm leading-relaxed text-muted-foreground md:py-20 md:text-base">
        <p className="font-serif text-2xl leading-snug text-foreground">Fourth Group &amp; Co helps authors make informed, well-scoped decisions about the next stage of a book.</p>
        <p>Our work spans book marketing and promotion, author branding and websites, Amazon publishing support, search and digital visibility, audiobook production, and rights-aware preparation for screen conversations.</p>
        <p>We begin by understanding the manuscript, its intended readers, and the author's goals. Before work starts, the proposed deliverables, fees, and schedule are confirmed in writing. Promotional wording and creative are shared with the author for approval before publication.</p>
        <p>Authors may choose one service or discuss a broader project. We do not promise sales, rankings, reviews, media coverage, platform acceptance, representation, or a screen deal.</p>
        <div className="flex flex-wrap gap-3 pt-3">
          <Button asChild><Link to="/campaign-proposal" search={{}}>Start a Project <ArrowRight /></Link></Button>
          <Button asChild variant="outline"><Link to="/contact">Ask a Question</Link></Button>
        </div>
      </section>
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionIntro kicker="Our Leadership & Team" title="A team connected by a commitment to stories." />
          <LeadershipCards />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <SectionIntro kicker="How We Work" title="Clear scope. Thoughtful creative. Author approval." />
        <WhyGrid />
        <div className="mt-10 text-center">
          <Button asChild size="lg" className="h-12 rounded-none"><Link to="/campaign-proposal" search={{}}>Discuss Your Book <ArrowRight /></Link></Button>
        </div>
      </section>
    </PageShell>
  );
}