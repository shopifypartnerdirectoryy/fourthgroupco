import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { CampaignCards } from "@/components/agency";

const BASE_URL = "https://fourthgroupco.lovable.app";
const TITLE = "Featured Books | Fourth Group & Co TikTok Book Features";
const DESCRIPTION = "Discover books introduced through Fourth Group & Co's TikTok Book Feature service, with a responsive portfolio of titles and authors.";

export const Route = createFileRoute("/client-campaigns")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: `${BASE_URL}/client-campaigns` }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${BASE_URL}/client-campaigns` },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHeader
        kicker="TikTok Book Feature Portfolio"
        title="Books introduced through Fourth Group & Co"
        intro="Discover a selection of books featured through Fourth Group & Co's TikTok Book Feature service. We help authors introduce their stories to a wider digital audience through creative, book-focused promotional features."
      />
      <section className="bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
          <CampaignCards />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-14 text-center md:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Would You Like Your Book Featured?</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Introduce your book to new readers.</h2>
        <Button asChild size="lg" className="mt-7 h-12 rounded-none">
          <Link to="/marketing-services" hash="tiktok">Explore TikTok Book Features <ArrowRight /></Link>
        </Button>
      </section>
    </PageShell>
  );
}