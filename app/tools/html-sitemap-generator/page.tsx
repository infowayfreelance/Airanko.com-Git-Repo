import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, Zap } from 'lucide-react'
import Navbar from '@/components/navbar'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import HtmlSitemapGeneratorTool from '@/components/html-sitemap-generator/html-sitemap-generator-tool'
import HtmlSitemapGeneratorSeoSections, { htmlSitemapFaqs } from '@/components/html-sitemap-generator-seo-sections'
import { CookieSettingsLink } from '@/components/cookie-consent/cookie-settings-link'

export const metadata: Metadata = {
  title: "Free HTML Sitemap Generator with Live Preview | Ai Ranko",
  description: "Create an HTML sitemap from any public URL: crawl up to 100 pages, pick a layout and theme, preview it live and export as HTML, Markdown or JSON. Free.",
  keywords:
    'html sitemap generator, free sitemap generator, html sitemap creator, website sitemap maker, sitemap.xml generator, visual sitemap, sitemap template, sitemap design tool',
  alternates: { canonical: 'https://airanko.com/tools/html-sitemap-generator' },
  openGraph: {
    title: "Free HTML Sitemap Generator with Live Preview | Ai Ranko",
    description: "Create an HTML sitemap from any public URL: crawl up to 100 pages, pick a layout and theme, preview it live and export as HTML, Markdown or JSON. Free.",
    url: 'https://airanko.com/tools/html-sitemap-generator',
    siteName: 'Ai Ranko',
    images: [
      {
        url: 'https://airanko.com/ai-ranko-og.webp',
        width: 1200, height: 630, alt: 'HTML Sitemap Generator | Ai Ranko',
      },
    ],
    locale: 'en_GB', type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Free HTML Sitemap Generator with Live Preview | Ai Ranko",
    description: "Create an HTML sitemap from any public URL: crawl up to 100 pages, pick a layout and theme, preview it live and export as HTML, Markdown or JSON. Free.",
    images: ['https://airanko.com/ai-ranko-og.webp'],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://airanko.com/tools/html-sitemap-generator#app",
  "name": "HTML Sitemap Generator",
  "url": "https://airanko.com/tools/html-sitemap-generator",
  "description": "Create an HTML sitemap from any public URL: reads sitemap.xml or crawls internal links (up to 100 pages), groups pages by URL path, and exports standalone HTML, an HTML snippet, Markdown, JSON or plain text with a live preview. Free, no signup.",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript. Works in modern browsers.",
  "isAccessibleForFree": true,
  "featureList": [
    "Auto mode reads sitemap.xml first, falls back to internal-link crawl",
    "Up to 100 pages, crawl depth 1 to 5",
    "Page titles and meta descriptions (optional)",
    "Pages grouped by URL path",
    "5 layouts: Tree, Cards, List, Columns, Compact",
    "4 themes plus custom accent colour",
    "Toggle URLs, descriptions, dates, search box and stats",
    "Live preview",
    "Export as standalone HTML, HTML snippet, Markdown, JSON or plain text"
  ],
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "GBP"
  },
  "provider": {
    "@id": "https://airanko.com/#organization"
  }
}

const faqJsonLd = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  '@id': 'https://airanko.com/tools/html-sitemap-generator#faq',
  mainEntity: htmlSitemapFaqs.map(({ q, a }) => ({
    '@type': 'Question', name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function HtmlSitemapGeneratorPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />      <Navbar />
      <BreadcrumbSchema items={[{ name: 'Tools', href: '/#tools' }, { name: 'HTML Sitemap Generator', href: '/tools/html-sitemap-generator' }]} />

      <div className="border-b border-border bg-card px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="flex items-center gap-1.5 transition-colors hover:text-foreground">
            <Zap className="h-3.5 w-3.5 text-primary" />
            Ai Ranko
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/#tools" className="transition-colors hover:text-foreground">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-foreground">HTML Sitemap Generator</span>
        </div>
      </div>

      <main>
        <HtmlSitemapGeneratorTool />
      </main>

      <HtmlSitemapGeneratorSeoSections />

      <footer className="mt-12 border-t border-border bg-card px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" aria-label="Ai Ranko home">
            <img src="/images/ai-ranko-logo.webp" alt="Ai Ranko" className="h-7 w-auto" />
          </Link>
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Ai Ranko. Free AI SEO &amp; image tools — no signup required.
          </p>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/blog" className="transition-colors hover:text-foreground">Blog</Link>
            <Link href="/sitemap" className="transition-colors hover:text-foreground">Sitemap</Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-foreground">Privacy</Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-foreground">Terms</Link>
            <Link href="/contact" className="transition-colors hover:text-foreground">Contact</Link>
            <CookieSettingsLink className="transition-colors hover:text-foreground" />
          </nav>
        </div>
      </footer>
    </div>
  )
}
