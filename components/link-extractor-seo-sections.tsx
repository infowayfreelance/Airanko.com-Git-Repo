import Link from 'next/link'
import {
  Globe,
  Map,
  Link2,
  ExternalLink,
  EyeOff,
  FileText,
  Download,
  ShieldCheck,
  Search,
  Filter,
  CheckCircle2,
  TrendingUp,
  Layers,
  Wrench,
  Monitor,
  ChevronDown,
} from 'lucide-react'

// ─── How It Works ────────────────────────────────────────────────────────────

const steps = [
  {
    icon: Globe,
    step: '01',
    title: 'Enter Your URL',
    desc: 'Paste any website URL into the tool and hit "Crawl Site." No login, no setup, no extensions required.',
  },
  {
    icon: Filter,
    step: '02',
    title: 'Crawl & Filter',
    desc: 'Crawl up to 500 pages, with 100 pages and depth 3 as the defaults. Depth can be set from 0 to 6. Turn sitemap discovery on and filter internal, external, nofollow or file links.',
  },
  {
    icon: Download,
    step: '03',
    title: 'Export Your Links',
    desc: 'When the crawl finishes, download your link inventory as CSV, TXT or JSON. CSV and JSON include source pages and occurrence counts; TXT contains URLs only.',
  },
]

// ─── Key Features ────────────────────────────────────────────────────────────

const features = [
  {
    icon: Search,
    title: 'Whole-Site Crawling',
    desc: 'Crawl up to 500 pages in one run, with 100 pages selected by default. Page, depth and domain settings determine which discovered pages are visited.',
  },
  {
    icon: Map,
    title: 'Sitemap Discovery',
    desc: 'Auto-detects sitemap.xml and robots.txt to surface URLs that aren\'t linked from any visible page.',
  },
  {
    icon: Link2,
    title: 'Internal Link Filter',
    desc: 'Filter internal links found in the crawled pages to review site structure and crawl depth.',
  },
  {
    icon: ExternalLink,
    title: 'External Link Filter',
    desc: 'Review the sites your crawled pages link out to.',
  },
  {
    icon: EyeOff,
    title: 'Nofollow Detection',
    desc: 'Spot links marked nofollow, so you can check each one is marked the way you intended.',
  },
  {
    icon: FileText,
    title: 'File Link Extraction',
    desc: 'Lists PDF, DOC and other recognised file-type links found in the crawled HTML.',
  },
  {
    icon: Download,
    title: 'Export to CSV / JSON / TXT',
    desc: 'CSV includes the filtered link list with source pages and counts; JSON includes the full crawl result. TXT contains filtered URLs only.',
  },
  {
    icon: ShieldCheck,
    title: 'How Your Crawl Is Handled',
    desc: 'Pages are fetched server-side to build your link list. URLs, fetched HTML and results are processed in memory for the request and current browser page session. The crawler code has no database or browser-storage writes and no explicit application logging; hosting-log retention is not established by this code. Only crawl sites you own or have permission to audit.',
  },
]

// ─── Why Link Audits Matter ──────────────────────────────────────────────────

const whyPoints = [
  { icon: Wrench, text: 'Build a list of links to test for errors' },
  { icon: Layers, text: 'Investigate possible orphan pages by comparing your sitemap with crawled internal links' },
  { icon: ExternalLink, text: 'Review the sites you link out to and remove links that are no longer relevant' },
  { icon: TrendingUp, text: 'Strengthen internal linking for better crawlability and indexation' },
  { icon: EyeOff, text: 'Analyse nofollow usage to check links are marked as intended' },
  { icon: Monitor, text: 'No software to install' },
  { icon: CheckCircle2, text: 'Works in modern browsers on desktop, tablet and mobile' },
]

export const linkExtractorFaqs = [
  { q: "What is a link extractor and what does it do?", a: "A link extractor crawls a website and collects links found in the pages it reads, within your page and depth settings. It identifies internal links, external links, nofollow links and file links for review.", content: <>{"A link extractor crawls a website and collects links found in the pages it reads, within your page and depth settings. It identifies internal links, external links, nofollow links and file links for review."}</> },
  { q: "How many pages can this tool crawl?", a: "Ai Ranko's Link Extractor crawls up to 500 pages per run, with a default of 100 pages. Depth ranges from 0 to 6, with a default of 3; the start page is depth 0. When sitemap discovery is on, it reads sitemap URLs found through robots.txt or conventional sitemap locations and queues those pages at depth 1, subject to your settings.", content: <>{"Ai Ranko's Link Extractor crawls up to 500 pages per run, with a default of 100 pages. Depth ranges from 0 to 6, with a default of 3; the start page is depth 0. When sitemap discovery is on, it reads sitemap URLs found through robots.txt or conventional sitemap locations and queues those pages at depth 1, subject to your settings."}</> },
  { q: "Do I need to create an account to use this tool?", a: "No. The Link Extractor is free, with no signup, no login and no subscription required. Paste your URL and select Crawl Site.", content: <>{"No. The Link Extractor is free, with no signup, no login and no subscription required. Paste your URL and select Crawl Site."}</> },
  { q: "What export formats are supported?", a: "You can download CSV, TXT or JSON. CSV exports the filtered link list with source pages and occurrence counts; JSON includes the full crawl result, links and crawled-page records. TXT exports only the filtered link URLs, one per line.", content: <>{"You can download CSV, TXT or JSON. CSV exports the filtered link list with source pages and occurrence counts; JSON includes the full crawl result, links and crawled-page records. TXT exports only the filtered link URLs, one per line."}</> },
  { q: "Can it detect nofollow links?", a: "Yes. The tool has a nofollow flag and filter. It retains the rel value from the first recorded occurrence of each normalised URL; sponsored and ugc can appear in that value but have no dedicated flags. Check the source if the same URL has different rel values on different pages. Google explains nofollow, sponsored and ugc, so review whether links are marked as intended.", content: <>{"Yes. The tool has a nofollow flag and filter. It retains the rel value from the first recorded occurrence of each normalised URL; sponsored and ugc can appear in that value but have no dedicated flags. Check the source if the same URL has different rel values on different pages. Google explains "}<Link href="https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{"nofollow, sponsored and ugc"}</Link>{", so review whether links are marked as intended."}</> },
  { q: "Is this tool safe to use? Is my data stored?", a: "Pages are fetched server-side to build your link list. URLs, fetched HTML and results are processed in memory for the request and current browser page session. The crawler code has no database or browser-storage writes and no explicit application logging; hosting-log retention is not established by this code. Only crawl sites you own or have permission to audit.", content: <>{"Pages are fetched server-side to build your link list. URLs, fetched HTML and results are processed in memory for the request and current browser page session. The crawler code has no database or browser-storage writes and no explicit application logging; hosting-log retention is not established by this code. Only crawl sites you own or have permission to audit."}</> },
  { q: "Can I use this tool to find broken links?", a: "Not as a complete broken-link check. It records HTTP failures for pages it crawls, and JSON includes their status codes where available. The seed page reuses its initial HTML without recording that status code in its page record. CSV and TXT do not include status codes, and external destinations and file links are not routinely fetched to validate them. Export the list for further testing or run a site audit for page-level problems.", content: <>{"Not as a complete broken-link check. It records HTTP failures for pages it crawls, and JSON includes their status codes where available. The seed page reuses its initial HTML without recording that status code in its page record. CSV and TXT do not include status codes, and external destinations and file links are not routinely fetched to validate them. Export the list for further testing or run a "}<Link href="/tools/site-audit" className="font-semibold text-primary hover:underline">{"site audit"}</Link>{" for page-level problems."}</> },
  { q: "Does it work on all websites?", a: "The tool works on publicly accessible websites. Password-protected or login-gated pages can't be crawled, and sites that block automated requests or build their links with JavaScript may return fewer results.", content: <>{"The tool works on publicly accessible websites. Password-protected or login-gated pages can't be crawled, and sites that block automated requests or build their links with JavaScript may return fewer results."}</> },
  { q: "Does this tool work on mobile devices?", a: "Yes. The Link Extractor works in modern browsers on desktop, tablet and mobile.", content: <>{"Yes. The Link Extractor works in modern browsers on desktop, tablet and mobile."}</> },
  { q: "What's the difference between internal and external links?", a: "Internal links point to other pages on the same website; external links point to a different domain. Internal links help visitors and search engines find your pages, while external links show where your site sends people.", content: <>{"Internal links point to other pages on the same website; external links point to a different domain. Internal links help visitors and search engines find your pages, while external links show where your site sends people."}</> },
  { q: "Can it find orphan pages?", a: "It can help you find candidates. Compare a separate sitemap URL list with internal link targets in the export. A URL with no incoming link in a limited crawl may simply be outside the pages inspected, so confirm coverage before calling it an orphan. Google recommends linking to pages you want found (Google Search Central).", content: <>{"It can help you find candidates. Compare a separate sitemap URL list with internal link targets in the export. A URL with no incoming link in a limited crawl may simply be outside the pages inspected, so confirm coverage before calling it an orphan. Google recommends linking to pages you want found ("}<Link href="https://developers.google.com/search/docs/crawling-indexing/links-crawlable" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{"Google Search Central"}</Link>{")."}</> },
  { q: "Does it read links added by JavaScript?", a: "No. It reads the HTML each page returns, so links added later by JavaScript may not appear.", content: <>{"No. It reads the HTML each page returns, so links added later by JavaScript may not appear."}</> },
  { q: "Does the crawler respect robots.txt?", a: "It reads robots.txt to find sitemaps, but doesn't use Disallow rules to skip URLs. Crawl only sites you own or have permission to audit.", content: <>{"It reads robots.txt to find sitemaps, but doesn't use Disallow rules to skip URLs. Crawl only sites you own or have permission to audit."}</> },
  { q: "How is this different from the Site Audit tool?", a: "The Link Extractor gives you a full list of links and where they appear. The Site Audit checks pages for SEO, performance and security issues. Use the link list for internal-linking and outbound-link reviews, and the audit for page-level problems.", content: <>{"The Link Extractor gives you a full list of links and where they appear. The "}<Link href="/tools/site-audit" className="font-semibold text-primary hover:underline">{"Site Audit"}</Link>{" checks pages for SEO, performance and security issues. Use the link list for internal-linking and outbound-link reviews, and the audit for page-level problems."}</> }
]

export default function LinkExtractorSeoSections() {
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
              Three simple steps to crawl, extract, and export every link from any website.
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
              Filters and exports to help you review the links found in your crawl.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

<section className="px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl"><h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">{"What the Link Extractor Finds, and What It Can't See"}</h2><ul className="flex flex-col gap-3"><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"Finds:"}</strong>{" anchor links in crawled HTML, grouped as internal, external, nofollow or file links, with email, telephone and fragment links also collected. Sitemap discovery adds URLs to the crawl queue; sitemap-only URLs are not automatically added to the link export."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"Shows:"}</strong>{" anchor text, source pages, occurrence counts and the first recorded rel value for each normalised URL. Common tracking parameters and fragments are removed from normalised web URLs."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"May miss:"}</strong>{" pages behind a login, sites that block automated requests, links added by JavaScript, and pages beyond your selected limits."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"Status checks:"}</strong>{" HTTP results are recorded for pages visited by the crawler, with the seed-page record exception explained in the FAQ. The link export is not a status check of every destination. For page-level problems, run a "}<Link href="/tools/site-audit" className="font-semibold text-primary hover:underline">{"site audit"}</Link>{"."}</></li></ul></div></section>
      {/* ── Why Link Audits Matter ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
                Why Link Audits Matter
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed text-pretty">
                Broken links and weak internal linking make pages harder for visitors and search engines to reach. A full link list is the starting point for fixing them.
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

<section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl"><h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">{"How to Use Your Link Export in an SEO Audit"}</h2><ol className="flex flex-col gap-3"><li className="text-sm text-muted-foreground leading-relaxed"><>{"1. "}<strong className="text-foreground">{"Find orphan pages."}</strong>{" Compare a separate sitemap URL inventory with internal link targets in the export. Missing incoming links in a limited crawl are orphan candidates, not proof that no page links to them; Google recommends linking to the pages you want found ("}<Link href="https://developers.google.com/search/docs/crawling-indexing/links-crawlable" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{"Google Search Central"}</Link>{")."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><>{"2. "}<strong className="text-foreground">{"Check anchor text."}</strong>{" The export retains the first anchor text recorded for each normalised URL. Filter internal links and look for vague anchors such as \"click here\"; descriptive anchor text helps people and Google understand the target page ("}<Link href="https://developers.google.com/search/docs/crawling-indexing/links-crawlable" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{"Google Search Central"}</Link>{")."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><>{"3. "}<strong className="text-foreground">{"Review outbound links."}</strong>{" Filter external links and remove ones that are outdated or no longer relevant. Paid or sponsored links should carry rel=\"sponsored\" or rel=\"nofollow\" ("}<Link href="https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{"Google Search Central"}</Link>{")."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><>{"4. "}<strong className="text-foreground">{"Test for errors."}</strong>{" Review failed crawled pages, then take the link list into a separate URL check for destinations not crawled, or run a "}<Link href="/tools/site-audit" className="font-semibold text-primary hover:underline">{"site audit"}</Link>{", then fix or redirect anything broken."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><>{"5. "}<strong className="text-foreground">{"Tidy up your sitemaps."}</strong>{" If important pages are missing from the sitemap, rebuild it with the "}<Link href="/tools/xml-sitemap-generator" className="font-semibold text-primary hover:underline">{"XML sitemap generator"}</Link>{", or create a page for visitors with the "}<Link href="/tools/html-sitemap-generator" className="font-semibold text-primary hover:underline">{"HTML sitemap generator"}</Link>{". Not sure which you need? Read "}<Link href="/blog/html-sitemap-vs-xml-sitemap" className="font-semibold text-primary hover:underline">{"HTML sitemap vs XML sitemap"}</Link>{"."}</></li></ol></div></section>
<section className="px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-3xl"><h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">{"Extract Every Link From a Website"}</h2><p className="mt-3 text-muted-foreground leading-relaxed text-pretty"><>{"Whether you need a "}<strong className="text-foreground">{"link extractor online"}</strong>{" to audit a client site, or want to crawl a website for a technical SEO review, Ai Ranko handles it in one place: no downloads, no subscriptions, just paste a URL and crawl."}</></p><p className="mt-3 text-muted-foreground leading-relaxed text-pretty"><>{"Internal links help visitors and search engines find your pages ("}<Link href="https://developers.google.com/search/docs/crawling-indexing/links-crawlable" target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">{"Google Search Central"}</Link>{"). Use the "}<strong className="text-foreground">{"internal link checker"}</strong>{" to review links found within your crawl settings, compare incoming links with a separate sitemap inventory and investigate possible gaps."}</></p><p className="mt-3 text-muted-foreground leading-relaxed text-pretty"><>{"Our "}<strong className="text-foreground">{"external link extractor"}</strong>{" lists outbound connections found in the crawled HTML, so you can spot outdated links, links to pages that have moved and nofollow tags you didn't intend."}</></p><p className="mt-3 text-muted-foreground leading-relaxed text-pretty"><>{"Pages are fetched server-side; the current request and browser page session hold crawl data in memory. The application has no database or browser-storage writes or explicit logging, while hosting-log retention is not established by its code. This "}<strong className="text-foreground">{"website link crawler"}</strong>{" is built for SEO professionals, developers, and site owners alike."}</></p><p className="mt-3 text-muted-foreground leading-relaxed text-pretty"><>{"Prefer to do it by hand? Our guide on "}<Link href="/blog/how-to-extract-all-links-from-a-website" className="font-semibold text-primary hover:underline">{"how to extract all links from a website"}</Link>{" shows the manual methods."}</></p></div></section>
<section className="px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl"><h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">{"Crawl Settings Explained"}</h2><ul className="flex flex-col gap-3"><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"Pages:"}</strong>{" up to 500 pages per run, with a default of 100. This is a maximum, not a guarantee that every queued URL will be visited. Start with a lower number on large sites."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"Depth:"}</strong>{" ranges from 0 to 6, with a default of 3. The start page is depth 0; depth 1 includes directly linked pages. Each extra level can follow links from those pages. Sitemap seeds enter the queue at depth 1."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"Same domain:"}</strong>{" restricts queued URLs to the start host when enabled. External links are listed but are not followed through ordinary link traversal; turning the switch off does not create a general external-site crawl."}</></li><li className="text-sm text-muted-foreground leading-relaxed"><><strong className="text-foreground">{"Sitemap on:"}</strong>{" reads Sitemap directives in robots.txt or tries conventional sitemap locations, including nested indexes. It adds discovered URLs to the queue within the other settings. It does not enforce robots.txt Disallow rules."}</></li></ul><p className="mt-3 text-muted-foreground leading-relaxed text-pretty"><>{"Crawl only sites you own or have permission to audit, and keep crawls to a reasonable size."}</></p></div></section>
      {/* ── FAQ ── */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              Everything you need to know about Ai Ranko&apos;s free Link Extractor tool.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {linkExtractorFaqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-border bg-background shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading font-semibold text-foreground hover:text-primary transition-colors">
                  {faq.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.content}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
