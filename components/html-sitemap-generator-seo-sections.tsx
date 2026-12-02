import Link from 'next/link'
import {
  Globe, Palette, LayoutGrid, Download, Eye, Settings2, Map, Code,
  CheckCircle2, ArrowRight, Users, TrendingUp, FileCode, Search,
} from 'lucide-react'

export const htmlSitemapFaqs = [
  {
    "q": "What is an HTML sitemap?",
    "a": "An HTML sitemap is a normal web page that lists the pages of a website, grouped by section, with a link to each one. It is written for visitors; an XML sitemap is a file written for search engines. Read HTML sitemap vs XML sitemap for the full comparison."
  },
  {
    "q": "How does the generator discover pages?",
    "a": "In Auto mode, the tool first tries to read your sitemap.xml (via robots.txt or the standard /sitemap.xml path). If no XML sitemap is available, it falls back to crawling internal links from the URL you entered, up to the depth and page count you specify. You can also select sitemap-only or crawl-only mode."
  },
  {
    "q": "How many pages can it process?",
    "a": "Up to 100 pages per generation. Crawl depth is configurable from 1 to 5 levels."
  },
  {
    "q": "What export formats are supported?",
    "a": "Five formats: standalone HTML (complete styled page), HTML snippet (markup only), Markdown (for docs), JSON (structured data), and plain text (URL list)."
  },
  {
    "q": "Can I customise the design?",
    "a": "Yes. Pick from 4 built-in themes (Modern, Minimal, Classic, Dark), 5 layouts (Tree, Cards, List, Columns, Compact) and any accent colour via the picker or hex input. The preview updates as you change a setting."
  },
  {
    "q": "Does it work with single-page apps (SPAs)?",
    "a": "For SPAs, an XML sitemap is recommended. Pure client-rendered SPAs without sitemaps may yield limited results because the link crawler depends on server-rendered HTML."
  },
  {
    "q": "Is the tool free?",
    "a": "Yes. It is free, with no signup and no watermark."
  },
  {
    "q": "How do I add the generated sitemap to my website?",
    "a": "For the standalone HTML format, upload the downloaded file as /sitemap.html on your server and link to it from your footer. For the HTML snippet, paste the markup into an existing page (e.g. inside a /sitemap or /pages route)."
  },
  {
    "q": "Do I need an HTML sitemap if I already have an XML sitemap?",
    "a": "They do different jobs. The XML sitemap tells search engines which URLs you want crawled (Google Search Central); the HTML sitemap gives visitors, and crawlers following links, one page that links to every section. Small sites with simple menus may not need one; large or deep sites usually benefit. Need the XML file too? Use our XML sitemap generator."
  },
  {
    "q": "Which pages should I leave out of an HTML sitemap?",
    "a": "Leave out pages you don't want people to land on: noindex pages, redirects, duplicates, thank-you and login pages, and internal search results. Keep the pages you would want a new visitor to find. The tool follows redirects and does not automatically exclude noindex or non-200 URLs. The preview cannot remove or rename individual pages; its filter only changes what you see, not the export. Review and edit the exported HTML, Markdown, JSON or URL list before publishing."
  },
  {
    "q": "Will an HTML sitemap help my SEO?",
    "a": "It can help Google find pages through links, as long as they are ordinary <a href> links, which is how Google discovers pages it can crawl (Google Search Central). It won't make a page rank on its own; the pages it links to still need useful content."
  },
  {
    "q": "Does an HTML sitemap help accessibility?",
    "a": "It can. WCAG 2.2 success criterion 2.4.5 asks for more than one way to reach a page, and a site map is one of the ways listed, alongside site search and navigation (W3C)."
  },
  {
    "q": "Can I generate a sitemap for a staging site or a site behind a login?",
    "a": "The crawler needs a URL reachable from its server without signing in. Local, private or password-protected sites will not work. A staging site can work if it is publicly accessible; only generate sitemaps for sites you own or have permission to crawl."
  },
  {
    "q": "Where should I link to my HTML sitemap?",
    "a": "From your site footer, so it is one click from every page. Our own HTML sitemap is an example."
  }
]

const overview = 'https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview'
const crawlable = 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable'
const wcag = 'https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html'

function FaqAnswer({ text, index }: { text: string; index: number }) {
  const links: Record<string, string> = {
    'HTML sitemap vs XML sitemap': '/blog/html-sitemap-vs-xml-sitemap',
    'XML sitemap generator': '/tools/xml-sitemap-generator',
    'HTML sitemap': '/sitemap',
    'Google Search Central': index === 8 ? overview : crawlable,
    W3C: wcag,
  }
  return <>{text.split(/(HTML sitemap vs XML sitemap|XML sitemap generator|Google Search Central|W3C|HTML sitemap)/g).map((part, i) => {
    const href = links[part]
    const linked = (part === 'HTML sitemap' ? index === 13 : Boolean(href))
    return linked ? <a key={i} href={href} className="text-primary hover:underline" {...(href.startsWith('https:') ? { target: '_blank', rel: 'noopener' } : {})}>{part}</a> : part
  })}</>
}

export default function HtmlSitemapGeneratorSeoSections() {
  return (
    <>
      {/* ── How It Works ── */}
      <section className="border-t border-border bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">How It Works</h2>
            <p className="mt-3 text-muted-foreground">Use this free HTML sitemap generator to generate HTML sitemap pages for visitors. The HTML sitemap maker and creator groups your pages into sections.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { step: '01', title: 'Paste Your URL',       description: 'Enter any public URL. Choose source mode (auto, sitemap.xml, or crawl), max pages (5–100), and crawl depth (1–5 levels).', icon: Globe },
              { step: '02', title: 'We Crawl & Categorise', description: 'In Auto mode, the backend reads sitemap.xml first and falls back to internal-link crawling. It can fetch titles and descriptions, then groups pages by URL path.',        icon: Map },
              { step: '03', title: 'Customise & Export',   description: 'Pick from 5 layouts, 4 themes and any accent colour. Toggle URLs, descriptions, dates and search. The live preview updates as you change settings. Export as HTML, Markdown, JSON or plain text.', icon: Download },
            ].map((s) => (
              <div key={s.step} className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><s.icon className="h-5 w-5" /></div>
                  <span className="font-heading text-4xl font-bold text-muted/50">{s.step}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">What Goes in an HTML Sitemap (and What Doesn&apos;t)</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
            <p><strong>Include</strong> the pages you&apos;d want a new visitor to find: the homepage, main sections, service or product categories, key guides and the contact page.</p>
            <p><strong>Leave out:</strong></p>
            <ul className="mt-6 space-y-3">
              <li>noindex pages, redirects and duplicate URLs;</li>
              <li>thank-you, login, account and checkout pages;</li>
              <li>internal search results and filtered or sorted versions of the same list.</li>
            </ul>
            <p>On a large site, list sections and their most important pages rather than every single URL.</p>
            <p>The tool follows redirects and does not automatically exclude noindex or non-200 URLs. The preview cannot remove or rename individual pages; its filter changes only the displayed list, not the export. Review and edit the exported file before publishing.</p>
</div>
        </div>
      </section>

      {/* ── Key Features ── */}
      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">Modern Sitemap Tooling, Free</h2>
            <p className="mt-3 text-muted-foreground">Layouts, themes, live preview and five export formats, free and without signup.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Globe,      title: 'Real Crawl',         description: 'Reads sitemap.xml first in Auto mode, then falls back to fetching internal links from the URL you entered.',                  color: 'text-primary',    bg: 'bg-primary/10' },
              { icon: LayoutGrid, title: '5 Layouts',          description: 'Tree, Cards, List, Columns, Compact. Choose a layout for your list of pages.',                color: 'text-blue-600',   bg: 'bg-blue-50' },
              { icon: Palette,    title: '4 Themes + Accent',  description: 'Modern, Minimal, Classic, Dark. Custom accent colour via picker or hex input. Output matches your brand.',                          color: 'text-purple-600', bg: 'bg-purple-50' },
              { icon: Eye,        title: 'Live Preview',       description: 'The preview updates when you change a setting.',                          color: 'text-emerald-600',bg: 'bg-emerald-50' },
              { icon: Settings2,  title: 'Full Display Control', description: 'Toggle URLs, descriptions, last-modified dates, search box, stats bar. Hide what you don\'t need.',                                color: 'text-amber-600',  bg: 'bg-amber-50' },
              { icon: Download,   title: '5 Export Formats',   description: 'Standalone HTML, HTML snippet, Markdown, JSON, plain text. Copy or download — pick what your workflow needs.',                      color: 'text-rose-600',   bg: 'bg-rose-50' },
              { icon: Search,     title: 'Built-in Search',    description: 'Optionally include a client-side search box in the generated HTML — visitors find pages by typing.',                                color: 'text-teal-600',   bg: 'bg-teal-50' },
              { icon: Code,       title: 'Clean Semantic Markup', description: 'Generated HTML uses headings, lists and links. Review it in your site before publishing.',                    color: 'text-indigo-600', bg: 'bg-indigo-50' },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                <div className={`mb-3 inline-flex rounded-xl p-2.5 ${f.bg}`}><f.icon className={`h-5 w-5 ${f.color}`} /></div>
                <h3 className="mb-2 font-heading text-base font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why HTML Sitemaps Matter ── */}
      <section className="border-t border-border bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">
                Why Add an HTML Sitemap to Your Site
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                XML sitemaps tell search engines which URLs you want crawled (<a href={overview} target="_blank" rel="noopener" className="text-primary hover:underline">Google Search Central</a>). An HTML sitemap is for people: one page that links to every section of the site, which also gives crawlers another set of ordinary links to follow (<a href={crawlable} target="_blank" rel="noopener" className="text-primary hover:underline">Google Search Central</a>).
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                It helps most on large or deep sites, where some pages are several clicks from the menu, and it gives visitors a fallback when they can&apos;t find something in the navigation.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Improves internal linking — every page gets at least one inbound link',
                  'Gives deep pages a link from one easy-to-reach page',
                  'Helps screen-reader users find content faster',
                  'Provides a fallback when site search is down or limited',
                  'Functions as a publishing checklist for content teams',
                  <>One of the ways to meet WCAG 2.2 &apos;Multiple Ways&apos; (2.4.5) (<a href={wcag} target="_blank" rel="noopener" className="text-primary hover:underline">W3C</a>)</>,
                ].map((p, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { metric: '100',  label: 'Max pages',     sub: 'per generation' },
                { metric: '5',    label: 'Layouts',       sub: 'tested designs' },
                { metric: '4',    label: 'Themes',        sub: 'plus custom colour' },
                { metric: '5',    label: 'Export formats', sub: 'HTML, MD, JSON, text' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-5">
                  <span className="font-heading text-3xl font-bold text-primary">{s.metric}</span>
                  <span className="text-sm font-semibold text-foreground">{s.label}</span>
                  <span className="text-xs text-muted-foreground">{s.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">How the Generator Works, and Its Limits</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
            <ul className="mt-6 space-y-3">
              <li><strong>Auto mode reads your sitemap.xml first</strong> (from robots.txt or /sitemap.xml) and only crawls internal links if it finds no sitemap URLs. Sitemap-only and crawl-only modes are also available.</li>
              <li><strong>Up to 100 pages per run,</strong> with a default of 50 and crawl depth from 1 to 5 (default 3). Depth applies to the link crawl. On a larger site, crawl from a section URL or use the JSON export to build your own layout. Auto mode may still read a site-wide sitemap.</li>
              <li><strong>Publicly reachable URLs only.</strong> The server cannot sign in or reach your device&apos;s local site. A public staging site can work; a private or password-protected one cannot.</li>
              <li><strong>Client-rendered single-page apps</strong> may return few pages unless they have a sitemap.xml. The crawler reads returned HTML, without rendering JavaScript.</li>
              <li><strong>Page titles and descriptions are optional,</strong> because fetching them adds requests to the run.</li>
              <li><strong>Robots.txt is used for sitemap discovery,</strong> not to enforce Disallow rules. Only crawl sites you own or have permission to audit.</li>
              <li><strong>No per-user or IP rate limiter was found in this tool&apos;s code.</strong> Hosting limits can still apply. Results are held in request memory and your current page session; no database or saved-result cache is used by this tool. Server errors are logged, and hosting-log retention is not specified in the code.</li>
              <li><strong>No manual URL-list input.</strong> You cannot paste or upload a list, remove pages or rename individual links in the preview. Edit the exported file to curate the final list.</li>
            </ul>
</div>
        </div>
      </section>

      {/* ── Use Cases ── */}
      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">Who Uses This Tool</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: TrendingUp, title: 'SEO Managers',      description: 'Build HTML sitemaps for client sites and add internal links to every section without editing page by page.' },
              { icon: Users,      title: 'Content Teams',     description: 'Review discovered sections and pages as a publishing checklist. This is not a complete orphan-page audit.' },
              { icon: FileCode,   title: 'Web Developers',    description: 'Drop the standalone HTML straight into a /sitemap route. Or use the JSON output to generate custom layouts in code.' },
              { icon: Code,       title: 'Agencies',          description: 'Branded HTML sitemaps as deliverables. Pick a theme that matches the client and export in their accent colour.' },
            ].map((u) => (
              <div key={u.title} className="rounded-2xl border border-border bg-card p-5">
                <div className="mb-3 inline-flex rounded-xl bg-primary/10 p-2.5"><u.icon className="h-5 w-5 text-primary" /></div>
                <h3 className="mb-2 font-heading text-base font-semibold text-foreground">{u.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{u.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">Add It to Your Site and Link It From the Footer</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
            <ol className="mt-6 space-y-3">
              <li><strong>1. Export</strong> the standalone HTML and upload it as /sitemap.html, or paste the HTML snippet into an existing /sitemap page.</li>
              <li><strong>2. Link it from your footer</strong> so it&apos;s one click from every page, as on our own <Link href="/sitemap" className="text-primary hover:underline">HTML sitemap</Link>.</li>
              <li><strong>3. Re-run it when you add sections,</strong> so new pages don&apos;t go missing from the list.</li>
              <li><strong>4. Keep your XML sitemap too</strong> and submit it in Search Console; build one with the <Link href="/tools/xml-sitemap-generator" className="text-primary hover:underline">XML sitemap generator</Link>. For when to use which, read <Link href="/blog/html-sitemap-vs-xml-sitemap" className="text-primary hover:underline">HTML sitemap vs XML sitemap</Link>.</li>
            </ol>
</div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-border bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {htmlSitemapFaqs.map((faq, index) => (
              <details key={faq.q} className="group rounded-2xl border border-border bg-card">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 font-heading text-sm font-semibold text-foreground">
                  {faq.q}
                  <span className="shrink-0 transition-transform duration-200 group-open:rotate-180">
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </summary>
                <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground"><FaqAnswer text={faq.a} index={index} /></p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-border bg-gradient-to-br from-primary/5 via-accent/5 to-transparent px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground">Ready to Build Your Sitemap?</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Generate an HTML sitemap and export it in one of five formats. Free, no signup.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/tools/site-audit" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted">
              Site Audit Tool <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/tools/meta-checker" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted">
              Meta Tag Checker <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/tools/seo-strategy-maker" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">
              SEO Strategy Maker <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
