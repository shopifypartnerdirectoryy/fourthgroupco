import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { AgencyFaqs, SectionIntro, ServiceTerms, ServicesCatalogue } from "@/components/agency";
import { SERVICE_CATEGORIES } from "@/data/agency";

const BASE_URL = "https://fourthgroupco.lovable.app";
const TITLE = "Author Marketing Services | Fourth Group & Co";
const DESCRIPTION = "Explore Fourth Group & Co's book marketing, audiobook production, author branding, Amazon publishing, digital visibility, and publishing and screen services.";

export const Route = createFileRoute("/marketing-services")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: `${BASE_URL}/marketing-services` }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${BASE_URL}/marketing-services` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Author Marketing and Publishing Support",
          serviceType: SERVICE_CATEGORIES.map((category) => category.title),
          provider: { "@type": "Organization", name: "Fourth Group & Co", url: BASE_URL },
          url: `${BASE_URL}/marketing-services`,
          description: DESCRIPTION,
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
          ],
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
        kicker="Author Marketing & Publishing Support"
        title="Individual services for every stage of a book's life"
        intro="Explore six connected service categories, from book promotion and audiobook production to digital visibility and screen opportunities. Each service can be commissioned individually or scoped into a wider project."
      />
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <ServicesCatalogue />
      </section>
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionIntro center={false} kicker="Trust & Transparency" title="Service terms in plain language" />
          <ServiceTerms />
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="h-12 rounded-none">
              <Link to="/campaign-proposal" search={{}}>Request a Project Proposal <ArrowRight /></Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-16 md:py-20">
        <SectionIntro kicker="Frequently Asked Questions" title="Choosing the right service." />
        <AgencyFaqs />
      </section>
    </PageShell>
  );
}