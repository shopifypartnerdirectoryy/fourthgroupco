import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Headphones } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { NewsletterSignup } from "@/components/home-extras";
import {
  AgencyFaqs,
  AuthorExperienceSection,
  BusinessPillarCards,
  CampaignCards,
  CampaignProposalForm,
  PackageCards,
  ScreenDivision,
  SectionIntro,
} from "@/components/agency";
import { AGENCY } from "@/data/agency";
import heroDesk from "@/assets/hero-desk.jpg";
import earlyMornings from "@/assets/early-mornings-with-dick.jpg";
import nobelPursuits from "@/assets/nobel-pursuits.jpg";
import stjarnasStars from "@/assets/stjarnas-stars.jpg";

const TITLE = "Fourth Group & Co | Author Marketing, Publishing Support & Audiobooks";
const DESCRIPTION = "Fourth Group & Co helps authors strengthen their publishing presence, connect with readers, develop professional audiobooks, and explore opportunities for their stories.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    links: [{ rel: "canonical", href: "https://fourthgroupco.lovable.app/" }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://fourthgroupco.lovable.app/" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
        <img src={heroDesk} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover opacity-15" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-secondary/70 via-secondary/65 to-secondary/90" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{AGENCY.subtitle}</p>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.08] md:text-6xl">Your Story Deserves a Wider Audience.</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary-foreground/80 md:text-lg">We help authors strengthen their publishing presence, connect with readers, develop professional audiobooks and explore new opportunities for their stories.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-none px-7"><Link to="/marketing-services">Explore Our Services <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-none border-secondary-foreground/35 bg-transparent px-7 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"><a href="#proposal">Start Your Project <ArrowRight /></a></Button>
            </div>
            <p className="mt-8 font-serif text-lg italic text-primary">{AGENCY.tagline}</p>
          </div>
          <div className="relative hidden h-[420px] lg:block" aria-hidden="true">
            <img src={nobelPursuits} alt="" className="absolute left-0 top-10 w-40 rotate-[-6deg] shadow-2xl" />
            <img src={earlyMornings} alt="" className="absolute left-24 top-0 z-10 w-48 shadow-2xl" />
            <img src={stjarnasStars} alt="" className="absolute right-0 top-24 w-40 rotate-[5deg] shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[.8fr_1.2fr] md:items-center md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">About Fourth Group &amp; Co</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Author support, shaped around the work.</h2>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">Fourth Group &amp; Co supports authors with book marketing, publishing guidance, author branding, audiobook production, and rights-aware screen opportunities. Each project begins with the book, the author’s goals, and a clear scope of work.</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link to="/about" className="text-primary underline-offset-4 hover:underline">More about us</Link>
              <Link to="/literary-magazines" className="text-primary underline-offset-4 hover:underline">Literary magazines</Link>
              <Link to="/literary-agents" className="text-primary underline-offset-4 hover:underline">Literary agents</Link>
              <Link to="/grants-awards" className="text-primary underline-offset-4 hover:underline">Grants and awards</Link>
              <Link to="/news" className="text-primary underline-offset-4 hover:underline">News and articles</Link>
              <Link to="/author-community" className="text-primary underline-offset-4 hover:underline">Author community</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionIntro kicker="What We Do" title="Three clear ways to move your book forward." intro="Choose a focused service or explore a broader plan. We keep the work connected to your goals and your readers." />
          <BusinessPillarCards />
        </div>
      </section>

      <section className="bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Featured Books</p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl">Books We Have Championed</h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/75">A selection of books and authors connected with Fourth Group &amp; Co’s promotional work.</p>
          </div>
          <CampaignCards limit={8} />
          <div className="mt-9 text-center"><Button asChild variant="link" className="text-primary"><Link to="/client-campaigns">Explore the featured-book portfolio <ArrowRight /></Link></Button></div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1.1fr_.9fr] md:items-center md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Audiobook Production</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Let readers meet your story through audio.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">From narration planning and casting to recording coordination, editing, mastering, and distribution preparation, each audiobook project is scoped around the manuscript.</p>
            <Button asChild className="mt-7 h-11 rounded-none"><Link to="/audiobook-production">Explore Audiobook Production <ArrowRight /></Link></Button>
          </div>
          <div className="border-l-2 border-primary bg-muted/40 p-7 md:p-9">
            <Headphones aria-hidden="true" className="size-7 text-primary" />
            <p className="mt-5 font-serif text-2xl leading-snug">A clear production path, from manuscript review to final delivery.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Narrator options, timing, revisions, and distribution preparation are confirmed in the written project scope.</p>
          </div>
        </div>
      </section>

      <AuthorExperienceSection />

      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionIntro kicker="How We Work" title="A straightforward path from idea to delivery." intro="You stay close to the decisions; we keep the work organized and the scope clear." />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Tell us about the book", "Share the title, stage, goals, and the kind of support you are looking for."],
              ["02", "Agree the scope", "We outline the proposed deliverables, fees, and schedule in writing before work begins."],
              ["03", "Create and review", "The project moves through its agreed steps, with promotional materials shared for approval before publication."],
            ].map(([number, title, detail]) => (
              <li key={number} className="border-t border-border bg-background p-6">
                <span className="font-serif text-2xl text-primary">{number}</span>
                <h3 className="mt-4 font-serif text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionIntro kicker="Featured Service Packages" title="Campaigns assembled for launch." intro="Each package brings together the deliverables shown, with scope tailored to your book. Package names describe the offer—not a promised sales result." />
          <PackageCards />
          <p className="mt-7 text-center text-xs text-muted-foreground">Creative deliverables include one round of revisions unless stated otherwise. Items not listed are scoped separately; see our <Link to="/marketing-services" hash="terms" className="text-primary underline">service terms</Link>.</p>
        </div>
      </section>

      <section className="border-y border-secondary-foreground/10 bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <ScreenDivision />
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-secondary-foreground/15 pt-6 text-sm">
            <Link to="/screen-adaptation" className="text-primary underline-offset-4 hover:underline">Book-to-screen assessment</Link>
            <Link to="/movie-adaptation" className="text-primary underline-offset-4 hover:underline">Screen pitch library</Link>
          </div>
        </div>
      </section>

      <NewsletterSignup />

      <section className="bg-background">
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
          <SectionIntro kicker="Frequently Asked Questions" title="A few useful answers before you begin." />
          <AgencyFaqs />
        </div>
      </section>

      <section id="proposal" className="scroll-mt-10 border-y border-border bg-accent/35">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-20 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Start Your Project</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">Tell us what your book needs.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Share a few details about your project. Your enquiry is saved for the Fourth Group &amp; Co team to review, and you can always reach us directly by email.</p>
            <p className="mt-4 text-sm"><a href="mailto:hello@fourthgroup.co" className="text-primary underline underline-offset-4">hello@fourthgroup.co</a></p>
          </div>
          <CampaignProposalForm />
        </div>
      </section>
    </PageShell>
  );
}