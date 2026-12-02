import Link from 'next/link'
import {
  Globe,
  KeySquare,
  BarChart2,
  CalendarDays,
  Settings2,
  Map,
  Upload,
  SlidersHorizontal,
  FileText,
  Target,
  TrendingUp,
  Wrench,
  BookOpen,
  Layers,
  Clock,
  BadgeDollarSign,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react'

// ─── How It Works ────────────────────────────────────────────────────────────

const steps = [
  {
    icon: Globe,
    step: '01',
    title: 'Enter Your Website',
    desc: 'Ai Ranko reads your pages, meta tags, sitemap, schema markup and robots.txt, within the crawl mode you choose.',
  },
  {
    icon: KeySquare,
    step: '02',
    title: 'Add Keywords & Competitors',
    desc: 'Enter your target keywords and optionally add competitor URLs. Ai Ranko compares the sampled pages to find content gaps and opportunities; it does not check live rankings.',
  },
  {
    icon: FileText,
    step: '03',
    title: 'Get Your Full SEO Strategy',
    desc: 'Get an SEO plan with a keyword strategy, content calendar, technical checklist and an 8-week roadmap, ready to review and act on.',
  },
]

// ─── Key Features ────────────────────────────────────────────────────────────

const features = [
  {
    icon: Globe,
    title: 'Auto Site Crawl',
    desc: 'Quick Audit reads the homepage plus up to 8 internal pages; Full Site Audit prefers XML sitemap URLs and fetches up to 40 additional pages. Both list the issues found within those limits.',
  },
  {
    icon: Target,
    title: 'Keyword Strategy',
    desc: 'Get keyword ideas based on your niche, website and target terms. Validate demand and relevance against your own search data.',
  },
  {
    icon: BarChart2,
    title: 'Competitor Analysis',
    desc: 'Add competitor URLs to compare sampled page content, headings and structure. Review content gaps and opportunities without assumed ranking or traffic figures.',
  },
  {
    icon: CalendarDays,
    title: 'Content Calendar',
    desc: 'Stop wondering what to publish next. Get a structured, topic-ready content calendar aligned with your target keywords and search intent.',
  },
  {
    icon: Settings2,
    title: 'Technical SEO Checklist',
    desc: 'Get a prioritised checklist covering titles, descriptions, headings, canonicals, indexability, schema, links, images, sitemap and robots.txt signals. Server response time is recorded; Core Web Vitals are not measured.',
  },
  {
    icon: Map,
    title: '2-Month SEO Roadmap',
    desc: 'No more guessing where to start. Get a clear, week-by-week action plan built around your goals, competition, and current site health.',
  },
]

// ─── Why Your Business Needs an SEO Strategy ────────────────────────────────

const whyPoints = [
  { icon: Target, text: 'Rank for the right keywords — not just any keywords' },
  { icon: TrendingUp, text: 'Outperform competitors who are already targeting your audience' },
  { icon: Wrench, text: 'Fix technical issues that silently kill your search rankings' },
  { icon: BookOpen, text: 'Publish content that matches real search intent — not filler' },
  { icon: Layers, text: 'Build relevance for your topics steadily, with a clear roadmap' },
  { icon: BadgeDollarSign, text: 'Stop wasting budget on tactics that don\'t move the needle' },
  { icon: BarChart2, text: 'See what was done and what changed, month by month' },
]

export const strategyFaqs = [
  {
    "q": "What is an AI SEO strategy creator?",
    "a": "An AI SEO strategy creator (also called an SEO strategy maker or generator) is a tool that analyses your website and builds an SEO plan from it: keyword research, competitor gaps, a content calendar, a technical checklist and a week-by-week roadmap."
  },
  {
    "q": "Is Ai Ranko's SEO strategy maker really free?",
    "a": "Yes. There is no charge, no credit card and no signup required to generate a strategy as a guest."
  },
  {
    "q": "How does the AI crawl my website?",
    "a": "After you enter your URL, Ai Ranko reads returned page HTML, meta tags, schema markup, XML sitemap and robots.txt. Quick Audit fetches the homepage plus up to 8 internal pages; Full Site Audit fetches the homepage plus up to 40 additional pages, preferring XML sitemap URLs and falling back to homepage links. Failed requests can reduce coverage."
  },
  {
    "q": "Can I use this tool without technical SEO knowledge?",
    "a": "Yes. The tool is built for marketers, business owners and bloggers as well as SEO specialists. Each recommendation says what to do and roughly in what order."
  },
  {
    "q": "Does the plan use live search volume or ranking data?",
    "a": "No. Keyword ideas come from your site, your niche and the keywords and competitors you enter, not from a live search-volume database. Check search volumes with a suitable keyword data source and review the queries and current positions your site actually gets in Google Search Console before you commit to a keyword."
  },
  {
    "q": "Does the tool support local SEO strategy?",
    "a": "Yes. Turn on the local business option and Ai Ranko adds a local SEO section, including NAP (name, address, phone) consistency, location signals and location-based keywords."
  },
  {
    "q": "What is included in the 2-month SEO roadmap?",
    "a": "The roadmap breaks your own audit findings into an 8-week, week-by-week plan — covering what to fix technically, which pages to improve or create, and which local/off-page opportunities to pursue, in the right order."
  },
  {
    "q": "How accurate is the AI-generated SEO strategy?",
    "a": "It is built from your site's crawl data, your target keywords and the competitors you add, but it is an AI-generated starting point, not a guarantee. Check its priorities against your own Search Console data and Google's SEO Starter Guide."
  },
  {
    "q": "Can I use this tool for client SEO reporting?",
    "a": "Yes. The plan is organised into clear sections, so you can share it with a client as a starting point. Review and edit it first, as you would any AI-generated document."
  },
  {
    "q": "How often should I generate a new SEO strategy?",
    "a": "Run it again whenever you launch new pages, move into a new market or see a clear drop in organic traffic, and review it every few months so the plan matches your site as it is now."
  },
  {
    "q": "What is an SEO strategy?",
    "a": "An SEO strategy is a plan for which searches you want your site to appear for, which pages will answer them and what has to be fixed first so search engines can crawl and understand those pages. Google's SEO Starter Guide covers the basics behind it."
  },
  {
    "q": "Is an SEO roadmap the same as an SEO strategy?",
    "a": "Not quite. The strategy decides what to target and why; the roadmap puts that work in order over time. This tool gives you both: the strategy sections, then an 8-week, week-by-week roadmap."
  },
  {
    "q": "Can I build an SEO strategy for a brand-new website?",
    "a": "Yes, although a new site has fewer pages to analyse, so the plan leans more on your keywords, niche and competitors. Our guide on how to build an SEO strategy for a new website explains what to do in the first weeks."
  },
  {
    "q": "Is my website data stored?",
    "a": "The tool holds crawl results and the generated plan in request memory and your current browser page session; it does not save them to an account database or browser storage. Generation sends your business inputs and crawl-derived content to a third-party AI service. Server logs record crawl URLs, timings and counts, and errors may include a short generated-text excerpt. The code does not specify hosting-log or third-party retention periods. There is no saved-plan deletion control; clear or reload the page to discard the in-page report, and manage any downloaded JSON or PDF files yourself."
  }
]

const starterGuide = 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'
const searchConsole = 'https://search.google.com/search-console/about'
const newWebsiteGuide = '/blog/how-to-build-an-seo-strategy-for-a-new-website'

function FaqAnswer({ text }: { text: string }) {
  const links: Record<string, string> = {
    'SEO Starter Guide': starterGuide,
    'Google Search Console': searchConsole,
    'how to build an SEO strategy for a new website': newWebsiteGuide,
  }
  return <>{text.split(/(SEO Starter Guide|Google Search Console|how to build an SEO strategy for a new website)/g).map((part, i) => {
    const href = links[part]
    return href ? <a key={i} href={href} className="text-primary hover:underline" {...(href.startsWith('https:') ? { target: '_blank', rel: 'noopener' } : {})}>{part}</a> : part
  })}</>
}

export default function SeoStrategyMakerSeoSections() {
  return (
    <div className="border-t border-border bg-background">

      {/* ── How It Works ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
              How It Works
            </h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              Three simple steps to build a complete, custom SEO strategy.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {steps.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.step}
                  className="relative flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <span className="font-heading text-4xl font-bold text-primary/15 select-none leading-none">
                    {s.step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Key Features ── */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
              Key Features
            </h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              What your plan covers, in one free tool.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">What Is an SEO Strategy, and What Is a Roadmap?</h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base"><p>An <strong>SEO strategy</strong> decides which searches your site should appear for, which pages will answer them and what has to be fixed first so search engines can crawl and understand those pages (<a href={starterGuide} target="_blank" rel="noopener" className="text-primary hover:underline">Google&apos;s SEO Starter Guide</a>). A <strong>roadmap</strong> puts that work in order: what to do in week 1, week 2 and so on. Ai Ranko gives you both, built from your own site rather than a blank template.</p><p>Use this SEO strategy maker as an SEO strategy generator or SEO strategy planner. Review the SEO roadmap before deciding what to publish or change.</p></div>
        </div>
      </section>

      {/* ── Why Your Business Needs an SEO Strategy ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
                Why Your Business Needs an SEO Strategy
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed text-pretty">
                Without a strategy, SEO is just guesswork. Here&apos;s what a proper plan unlocks.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {whyPoints.map((b) => {
                const Icon = b.icon
                return (
                  <li
                    key={b.text}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-4 w-4 text-primary" />
                    </span>
                    <span className="text-sm font-medium text-foreground">{b.text}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">Quick Audit or Full Site Audit?</h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <ul className="flex flex-col gap-3">
              <li><strong>Quick Audit</strong> fetches the homepage plus up to 8 internal pages selected from its links. Use it for a first look or a small site.</li>
              <li><strong>Full Site Audit</strong> fetches the homepage plus up to 40 additional pages, preferring URLs from your XML sitemap and falling back to homepage links if none are available. It covers a larger sample, not necessarily all pages. Discovery is also bounded, and failed requests can reduce coverage.</li>
              <li><strong>Either way,</strong> add your target keywords and up to 4 competitor URLs. Turn on <strong>Local business</strong> if you serve customers from a physical location, and provide the business profile URL the form asks for.</li>
            </ul>
            <p>The report appears on screen. You can review or edit its sections, download JSON, or choose Save as PDF to open your browser&apos;s print dialogue.</p>
</div>
        </div>
      </section>

      {/* ── Plan Coverage ── */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">What Your Plan Covers — and What to Check Yourself</h2>
            <p className="mt-2 text-muted-foreground text-pretty">Use the draft as a starting point, then check priorities against your own data.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-background">
                <th className="px-5 py-4 text-left font-heading font-semibold text-foreground w-2/5">In your Ai Ranko plan</th>
                <th className="px-5 py-4 text-center font-heading font-semibold text-primary w-1/5">Worth checking yourself</th>
              </tr></thead>
              <tbody>
                {[
                  ['Keyword strategy for your niche and target keywords', 'Search volumes from a keyword data source, and your current queries and positions in Google Search Console'],
                  ['Competitor content gaps for the URLs you add', 'Competitors you did not add, and live search-result positions'],
                  ['Content calendar', 'How much you can realistically publish'],
                  ['Technical SEO checklist: page tags, indexability, links, images, schema, sitemap, robots.txt and response time', 'Page speed and Core Web Vitals in PageSpeed Insights'],
                  ['Local SEO section (local business toggle)', 'Your Google Business Profile details'],
                  ['8-week, week-by-week roadmap', 'Results in Search Console after each change'],
                ].map(([included, check], i) => (
                  <tr key={included} className={`border-b border-border last:border-0 ${i % 2 === 0 ? 'bg-card' : 'bg-background'}`}>
                    <td className="px-5 py-3.5 font-medium text-foreground">{included}</td>
                    <td className="px-5 py-3.5 text-center">{check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SEO Content Block ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
            An SEO Strategy Built From Your Own Site
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Whether you run a start-up, a blog or an agency, an SEO strategy tells you which searches to aim for and what to fix first. Ai Ranko builds that plan around your website, your niche and the competitors you add: keyword ideas, competitor gaps, technical fixes and an 8-week roadmap. If your site is new, start with our guide on <Link href={newWebsiteGuide} className="text-primary hover:underline">how to build an SEO strategy for a new website</Link>.
            </p>
            <p>
              Want a quick check first? Run a free <Link href="/tools/site-audit">AI site audit</Link> or test your titles and descriptions with our <Link href="/tools/meta-checker">meta tag checker</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              Everything you need to know about Ai Ranko&apos;s AI SEO Strategy Maker.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {strategyFaqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-border bg-background shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading font-semibold text-foreground hover:text-primary transition-colors">
                  {faq.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                  <FaqAnswer text={faq.a} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
