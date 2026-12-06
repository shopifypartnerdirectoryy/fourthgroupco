import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, BookOpen, Check, Film, Headphones, Loader2, Quote, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { BUDGETS, GENRES, GOALS, LEADERSHIP, PACKAGES, PILLARS, SERVICE_CATEGORIES, SERVICE_TERMS, WHY, type Service } from "@/data/agency";
import { BOOKS } from "@/data/books";
import { AUTHOR_SERVICES } from "@/data/editorial-content";
import { EMAIL_MAX, EMAIL_MIN, EMAIL_STEP, emailCampaignPrice, usd } from "@/lib/pricing";
import { SITE } from "@/data/site";

export function SectionIntro({ kicker, title, intro, center = true }: { kicker: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{kicker}</p>
      <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{title}</h2>
      {intro ? <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{intro}</p> : null}
    </div>
  );
}

export function PackageCards() {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
      {PACKAGES.map((p) => (
        <article key={p.id} className={`relative flex flex-col rounded-sm border bg-card p-8 text-card-foreground transition-shadow hover:shadow-lg ${p.badge ? "border-primary shadow-md lg:-my-3 lg:py-11" : "border-border"}`}>
          {p.badge ? <span className="absolute -top-3 left-8 bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">{p.badge}</span> : null}
          <p className="font-serif text-sm text-primary">Package {p.number}</p>
          <h3 className="mt-2 font-serif text-2xl leading-tight">{p.name}</h3>
          <p className="mt-5 font-serif text-xl italic text-primary">Tailored to your book</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.audience}</p>
          <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
            {p.includes.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{i}</li>)}
          </ul>
          <Button asChild className="mt-8 h-12 rounded-none" variant={p.badge ? "default" : "outline"}>
            <Link to="/campaign-proposal" search={{ interest: p.name }}>{p.cta} <ArrowRight /></Link>
          </Button>
        </article>
      ))}
    </div>
  );
}

function EmailSelector() {
  const [contacts, setContacts] = useState(EMAIL_MIN);
  return (
    <div className="mt-5 rounded-sm border border-border bg-background p-5">
      <div className="flex items-baseline justify-between gap-4">
        <Label htmlFor="email-contacts" className="text-xs uppercase tracking-wider text-muted-foreground">Contacts</Label>
        <p aria-live="polite" className="text-right"><span className="font-serif text-2xl">{contacts.toLocaleString("en-US")}</span><span className="ml-3 font-serif text-2xl text-primary">{usd(emailCampaignPrice(contacts))}</span></p>
      </div>
      <Slider id="email-contacts" aria-label="Number of email contacts" className="mt-4" min={EMAIL_MIN} max={EMAIL_MAX} step={EMAIL_STEP} value={[contacts]} onValueChange={(v) => setContacts(v[0] ?? EMAIL_MIN)} />
      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground"><span>1,000</span><span>10,000</span></div>
    </div>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article id={s.id} className="flex scroll-mt-24 flex-col rounded-sm border border-border bg-card p-7 text-card-foreground">
      <p className="font-serif text-sm text-primary">{s.number}</p>
      <h4 className="mt-2 font-serif text-2xl leading-tight"><a href={`#${s.id}`} className="hover:text-primary">{s.title}</a></h4>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
      <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
        {s.prices.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt>{r.label}{r.detail ? <span className="block text-xs text-muted-foreground">{r.detail}</span> : null}</dt>
            <dd className="font-serif text-lg">{r.price}</dd>
          </div>
        ))}
      </dl>
      {s.emailSelector ? <EmailSelector /> : null}
      {s.includes ? <ul className="mt-5 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">{s.includes.map((i) => <li key={i} className="flex gap-2"><Check className="size-3.5 shrink-0 text-primary" />{i}</li>)}</ul> : null}
      {s.note ? <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{s.note}</p> : null}
      <Button asChild variant="link" className="mt-auto h-auto w-fit px-0 pt-6 text-primary">
        <Link to="/campaign-proposal" search={{ interest: s.title }}>{s.cta} <ArrowRight /></Link>
      </Button>
    </article>
  );
}

export function ServicesCatalogue() {
  const allAgencyServices = PILLARS.flatMap((pillar) => pillar.services);
  return (
    <div className="mt-6 space-y-16">
      <nav aria-label="Jump to a service category" className="sticky top-0 z-20 -mx-5 overflow-x-auto border-y border-border bg-background/95 px-5 py-3 backdrop-blur">
        <ul className="flex w-max gap-2">
          {SERVICE_CATEGORIES.map((category, index) => (
            <li key={category.id}><a href={`#category-${category.id}`} className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap border border-border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-primary hover:text-primary"><span className="font-serif text-primary">{String(index + 1).padStart(2, "0")}</span>{category.title}</a></li>
          ))}
        </ul>
      </nav>
      {SERVICE_CATEGORIES.map((category, index) => {
        const services = category.serviceIds
          .map((serviceId) => allAgencyServices.find((service) => service.id === serviceId))
          .filter((service): service is Service => service !== undefined);
        const editorialServices = AUTHOR_SERVICES.filter((service) => category.authorServiceNames.includes(service.name));
        return (
        <section key={category.id} id={`category-${category.id}`} className="scroll-mt-36" aria-labelledby={`heading-${category.id}`}>
          <div className="border-b border-border pb-4">
            <p className="font-serif text-sm text-primary">{String(index + 1).padStart(2, "0")}</p>
            <h3 id={`heading-${category.id}`} className="mt-2 font-serif text-2xl md:text-3xl">{category.title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{category.intro}</p>
          </div>
          {services.length ? <div className="mt-8 grid gap-6 md:grid-cols-2">{services.map((service) => <ServiceCard key={service.id} s={service} />)}</div> : null}
          {editorialServices.length ? <div className="mt-8 grid gap-6 md:grid-cols-2">{editorialServices.map((service) => (
            <article key={service.name} className="flex flex-col border border-border bg-card p-7 text-card-foreground">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{service.stage}</p>
              <h4 className="mt-2 font-serif text-2xl leading-tight">{service.name}</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.detail}</p>
              <ul className="mt-5 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">{service.includes.map((item) => <li key={item} className="flex gap-2"><Check className="size-3.5 shrink-0 text-primary" />{item}</li>)}</ul>
              <Button asChild variant="link" className="mt-auto h-auto w-fit px-0 pt-6 text-primary"><Link to="/contact">Discuss this service <ArrowRight /></Link></Button>
            </article>
          ))}</div> : null}
          {"relatedPages" in category ? <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5">{category.relatedPages.map((page) => <Link key={page.to} to={page.to} className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">{page.title} <ArrowRight className="size-4" /></Link>)}</div> : null}
        </section>
        );
      })}
    </div>
  );
}

export function BusinessPillarCards() {
  const pillars = [
    { title: "Book Growth & Visibility", detail: "Marketing and promotion shaped around the book, its readers, and the author's goals.", to: "/marketing-services" as const, label: "Explore book marketing", icon: BookOpen },
    { title: "Audiobook Production", detail: "Narration planning, production coordination, audio editing, mastering, and preparation.", to: "/audiobook-production" as const, label: "Explore audiobook production", icon: Headphones },
    { title: "Publishing & Screen Opportunities", detail: "Editorial support and rights-aware preparation for publishing and adaptation conversations.", to: "/screen-adaptation" as const, label: "Explore publishing and screen", icon: Film },
  ];
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {pillars.map(({ title, detail, to, label, icon: Icon }) => (
        <article key={title} className="flex flex-col border-t-2 border-primary bg-card p-7 text-card-foreground">
          <Icon aria-hidden="true" className="size-6 text-primary" />
          <h3 className="mt-5 font-serif text-2xl leading-tight">{title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
          <Button asChild variant="link" className="mt-5 h-auto w-fit px-0 text-primary"><Link to={to}>{label} <ArrowRight /></Link></Button>
        </article>
      ))}
    </div>
  );
}

export function CampaignCards({ limit }: { limit?: number }) {
  const uniqueBooks = BOOKS.filter((book, index, all) => all.findIndex((item) => `${item.title.trim().toLowerCase()}|${item.author.trim().toLowerCase()}` === `${book.title.trim().toLowerCase()}|${book.author.trim().toLowerCase()}`) === index);
  const list = limit ? uniqueBooks.slice(0, limit) : uniqueBooks;
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((b) => (
        <article key={`${b.title}-${b.author}`} className="group flex min-w-0 flex-col border border-secondary-foreground/15 bg-secondary-foreground/[0.03] p-5">
          <div className="grid aspect-[4/5] place-items-center overflow-hidden bg-background/5 p-4">
            <img src={b.image} alt={`${b.title} book cover`} loading="lazy" className="max-h-full w-auto object-contain shadow-xl transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">{b.tag}</p>
          <h3 className="mt-2 font-serif text-lg leading-tight">{b.title}</h3>
          <p className="mt-1 text-xs text-secondary-foreground/70">{b.author}</p>
        </article>
      ))}
    </div>
  );
}

export function AuthorExperienceSection() {
  const { data: stories = [] } = useQuery({
    queryKey: ["testimonials", "published"],
    queryFn: async () => {
      const { data, error } = await supabase.from("testimonials").select("id, member_name, specialty, quote, portrait_url, profile_url").eq("status", "published").order("created_at", { ascending: false }).limit(3);
      if (error) throw error;
      return data;
    },
  });

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <SectionIntro kicker="Author Experience" title={stories.length ? "What authors say" : "A thoughtful experience, from first conversation"} intro={stories.length ? undefined : "A clear scope, careful creative work, and communication grounded in the project you bring."} />
        {stories.length ? (
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {stories.map((story) => (
              <figure key={story.id} className="flex flex-col border border-border bg-card p-6 text-card-foreground">
                <Quote aria-hidden="true" className="size-5 text-primary" />
                <blockquote className="mt-4 flex-1 font-serif text-xl leading-snug">“{story.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4 text-xs">
                  {story.portrait_url ? <img src={story.portrait_url} alt={story.member_name} loading="lazy" className="size-10 rounded-full object-cover" /> : null}
                  <span><span className="block font-semibold">{story.profile_url ? <a href={story.profile_url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{story.member_name}</a> : story.member_name}</span>{story.specialty ? <span className="mt-1 block text-muted-foreground">{story.specialty}</span> : null}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-3">
            {[
              ["Clear scope", "The proposed deliverables and fees are confirmed in writing before work begins."],
              ["Author voice", "Promotional wording and creative are shared for approval before publication."],
              ["Careful coordination", "Each project is planned around its book, audience, and agreed schedule."],
            ].map(([title, detail]) => (
              <article key={title} className="bg-card p-6 text-card-foreground">
                <span className="block h-px w-10 bg-primary" />
                <h3 className="mt-4 font-serif text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export const AGENCY_FAQ = [
  { q: "Do you work with independently published authors?", a: "Yes. Fourth Group & Co works with authors and independent publishers at different stages of a book's life." },
  { q: "Can I purchase individual services?", a: "Yes. Individual services can be commissioned on their own or included in a broader campaign." },
  { q: "Do you offer audiobook production?", a: "Yes. The service includes narration planning and casting, recording coordination, editing, mastering, quality assurance, and distribution preparation, scoped in the proposal." },
  { q: "Can I choose my audiobook narrator?", a: "Narrator selection is discussed during planning and casting; available options are confirmed for the project." },
  { q: "How long does book promotion take?", a: "Creative pieces typically take 3–14 days; managed campaigns run for their agreed duration. The proposal confirms the project dates." },
  { q: "Do you guarantee book sales?", a: "No. Sales, rankings, views, reviews, media placements, and platform decisions are not guaranteed." },
  { q: "Do you work with international authors?", a: "Yes. The agency's services are available to authors and independent presses across countries and genres." },
  { q: "How can I submit my story for screen assessment?", a: "Use the campaign proposal form and choose Book-to-Screen Packaging, or visit the screen-adaptation page to review the process." },
  { q: "How does payment work?", a: "The written proposal confirms the service scope, price, and applicable payment arrangement before work begins. Existing checkout arrangements are unchanged." },
  { q: "Can I approve promotional materials before publication?", a: "Yes. Promotional wording and creative are shared for approval before anything goes live." },
] as const;

export function AgencyFaqs() {
  return (
    <Accordion type="single" collapsible className="mt-7">
      {AGENCY_FAQ.map((item, index) => (
        <AccordionItem key={item.q} value={`agency-${index}`}>
          <AccordionTrigger className="text-left font-serif text-lg">{item.q}</AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export const SCREEN_SERVICES = ["Book-to-screen assessment", "Story positioning", "Adaptation synopsis preparation", "Pitch deck development", "Screen adaptation presentation materials", "Industry introductions where available and authorised"];

export function ScreenDivision({ asH1 = false }: { asH1?: boolean }) {
  const H = asH1 ? "h1" : "h2";
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Book-to-Screen Packaging &amp; Representation</p>
        <H className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Preparing stories for the screen conversation</H>
        <p className="mt-5 text-sm leading-relaxed opacity-75">We explore the screen potential of compelling literary works and support suitable authors in preparing their stories for consideration by film and television industry professionals.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="h-12 rounded-none"><Link to="/campaign-proposal" search={{ interest: "Book-to-Screen Packaging" }}>Submit Your Story for Assessment <ArrowRight /></Link></Button>
          <Button asChild variant="link" className="h-12 text-primary"><Link to="/screen-adaptation">About the division</Link></Button>
        </div>
        <p className="mt-6 text-xs opacity-60">Assessment does not promise an adaptation, producer interest, distribution or representation.</p>
      </div>
      <ul className="grid gap-px border border-current/15 bg-current/10 sm:grid-cols-2">
        {SCREEN_SERVICES.map((s, i) => (
          <li key={s} className="flex gap-4 bg-secondary p-6 text-secondary-foreground"><span className="font-serif text-primary">0{i + 1}</span><span className="flex-1 text-sm">{s}</span>{i === 0 ? <Film className="size-4 text-primary" /> : null}</li>
        ))}
      </ul>
    </div>
  );
}

export function WhyGrid() {
  return (
    <div className="mt-12 grid gap-px overflow-hidden border-y border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {WHY.map(([t, d]) => <article key={t} className="bg-background p-7"><span className="block h-px w-10 bg-primary" /><h3 className="mt-5 font-serif text-xl">{t}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p></article>)}
    </div>
  );
}

export function ServiceTerms() {
  return (
    <dl className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2">
      {SERVICE_TERMS.map(([t, d]) => <div key={t} className="border-t border-border pt-4"><dt className="font-serif text-lg">{t}</dt><dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</dd></div>)}
    </dl>
  );
}

export function LeadershipCards() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {LEADERSHIP.map((m, i) => (
        <article key={m.name} className={`flex flex-col border bg-card text-card-foreground ${i === 0 ? "border-primary" : "border-border"}`}>
          <div className="grid aspect-[4/3] place-items-center bg-muted">
            {m.photo ? <img src={m.photo} alt={m.name} className="size-full object-cover" /> : <UserRound aria-label="Portrait to come" className="size-14 text-muted-foreground/50" />}
          </div>
          <div className="p-7">
            <p className="font-serif text-sm text-primary">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-serif text-2xl">{m.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">{m.role}</p>
            
          </div>
        </article>
      ))}
    </div>
  );
}

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(120, "Please keep this under 120 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  project_title: z.string().trim().min(1, "Please enter your book or project title").max(200),
  genre: z.string().min(1, "Please choose a genre"),
  campaign_goal: z.string().min(1, "Please choose your primary campaign goal"),
  budget_range: z.string().optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree so we can contact you about your proposal" }) }),
});
type Values = { full_name: string; email: string; project_title: string; genre: string; campaign_goal: string; budget_range: string; consent: boolean };
type Key = keyof Values;
const EMPTY: Values = { full_name: "", email: "", project_title: "", genre: "", campaign_goal: "", budget_range: "", consent: false };

export function CampaignProposalForm({ interest }: { interest?: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const set = <K extends Key>(k: K, v: Values[K]) => { setValues((p) => ({ ...p, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "busy") return;
    const parsed = schema.safeParse({ ...values, budget_range: values.budget_range || undefined });
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const i of parsed.error.issues) next[i.path[0] as Key] ??= i.message;
      setErrors(next);
      return;
    }
    if (honeypot) { setState("done"); return; }
    setState("busy");
    const d = parsed.data;
    const { error } = await supabase.from("campaign_requests").insert({
      full_name: d.full_name, email: d.email.toLowerCase(), project_title: d.project_title, genre: d.genre,
      campaign_goal: d.campaign_goal, budget_range: d.budget_range ?? null, interest: interest?.slice(0, 120) ?? null, consent: true,
    });
    if (error) { setState("error"); return; }
    setState("done");
    setValues(EMPTY);
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-sm border border-primary/50 bg-card p-8 text-center text-card-foreground md:p-10">
        <p className="font-serif text-3xl">Thank you — your request has been received.</p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">A Senior Campaign Strategist will review your project and reply by email with a tailored proposal. Questions in the meantime? Write to <a href={`mailto:${SITE.email}`} className="text-primary underline underline-offset-4">{SITE.email}</a>.</p>
        <Button variant="outline" className="mt-6 rounded-none" onClick={() => setState("idle")}>Submit another project</Button>
      </div>
    );
  }

  const err = (k: Key) => errors[k] ? <p id={`cp-${k}-err`} className="text-xs text-destructive">{errors[k]}</p> : null;
  const text = (k: "full_name" | "email" | "project_title", label: string, type = "text", auto?: string) => (
    <div className="grid gap-2">
      <Label htmlFor={`cp-${k}`}>{label} <span aria-hidden="true" className="text-primary">*</span></Label>
      <Input id={`cp-${k}`} type={type} autoComplete={auto} value={values[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `cp-${k}-err` : undefined} className="h-11 bg-background" />
      {err(k)}
    </div>
  );
  const select = (k: "genre" | "campaign_goal" | "budget_range", label: string, options: string[], required = true) => (
    <div className="grid gap-2">
      <Label htmlFor={`cp-${k}`}>{label} {required ? <span aria-hidden="true" className="text-primary">*</span> : <span className="text-xs text-muted-foreground">(optional)</span>}</Label>
      <Select value={values[k]} onValueChange={(v) => set(k, v)}>
        <SelectTrigger id={`cp-${k}`} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `cp-${k}-err` : undefined} className="h-11 bg-background"><SelectValue placeholder="Select" /></SelectTrigger>
        <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
      {err(k)}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-sm border border-border bg-card p-6 text-card-foreground shadow-sm md:p-9">
      {interest ? <p className="border-l-2 border-primary pl-3 text-sm">Enquiring about: <span className="font-semibold">{interest}</span></p> : null}
      <div className="grid gap-5 sm:grid-cols-2">{text("full_name", "Full name", "text", "name")}{text("email", "Email address", "email", "email")}</div>
      {text("project_title", "Book / project title")}
      <div className="grid gap-5 sm:grid-cols-2">{select("genre", "Genre", GENRES)}{select("campaign_goal", "Primary campaign goal", GOALS)}</div>
      {select("budget_range", "Estimated budget range", BUDGETS, false)}
      <div className="grid gap-2">
        <div className="flex items-start gap-3">
          <Checkbox id="cp-consent" checked={values.consent} onCheckedChange={(c) => set("consent", c === true)} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "cp-consent-err" : undefined} className="mt-0.5" />
          <Label htmlFor="cp-consent" className="text-xs font-normal leading-relaxed text-muted-foreground">I agree that Fourth Group &amp; Co may store these details and contact me about my proposal, as described in the <Link to="/privacy" className="text-primary underline underline-offset-2">Privacy Policy</Link>.</Label>
        </div>
        {err("consent")}
      </div>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" aria-hidden="true" />
      {state === "error" ? <p role="alert" className="rounded-sm border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">Your request could not be sent. Your details are still here — please try again, or email {SITE.email}.</p> : null}
      <Button type="submit" disabled={state === "busy"} className="h-12 rounded-none text-xs font-semibold tracking-[0.16em]">
        {state === "busy" ? <><Loader2 className="animate-spin" /> Sending…</> : "REQUEST CAMPAIGN PROPOSAL"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">Every submission is reviewed by a Senior Campaign Strategist. No obligation.</p>
    </form>
  );
}
