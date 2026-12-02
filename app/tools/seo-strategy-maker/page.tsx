import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, Zap } from 'lucide-react'
import Navbar from '@/components/navbar'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import SeoStrategyMakerTool from '@/components/seo-strategy-maker/seo-strategy-maker-tool'
import SeoStrategyMakerSeoSections, { strategyFaqs } from '@/components/seo-strategy-maker-seo-sections'
import { CookieSettingsLink } from '@/components/cookie-consent/cookie-settings-link'

export const metadata: Metadata = {
  title: "AI SEO Strategy Creator & Roadmap Planner (Free) | Ai Ranko",
  description: "Free AI SEO strategy creator: enter your URL for keywords, competitor gaps, a content calendar, a technical checklist and an 8-week SEO roadmap.",
  keywords:
    'SEO strategy maker, SEO plan generator, AI SEO tool, free SEO strategy, keyword strategy, content calendar, SEO roadmap, competitor analysis, technical SEO checklist',
  alternates: {
    canonical: 'https://airanko.com/tools/seo-strategy-maker',
  },
  openGraph: {
    title: "AI SEO Strategy Creator & Roadmap Planner (Free) | Ai Ranko",
    description: "Free AI SEO strategy creator: enter your URL for keywords, competitor gaps, a content calendar, a technical checklist and an 8-week SEO roadmap.",
    url: 'https://airanko.com/tools/seo-strategy-maker',
    siteName: 'Ai Ranko',
    images: [
      {
        url: 'https://airanko.com/ai-ranko-og.webp',
        width: 1200,
        height: 630,
        alt: 'AI SEO Strategy Creator — Ai Ranko',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "AI SEO Strategy Creator & Roadmap Planner (Free) | Ai Ranko",
    description: "Free AI SEO strategy creator: enter your URL for keywords, competitor gaps, a content calendar, a technical checklist and an 8-week SEO roadmap.",
    images: [
      'https://airanko.com/ai-ranko-og.webp',
    ],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://airanko.com/tools/seo-strategy-maker#app",
  "name": "AI SEO Strategy Creator",
  "url": "https://airanko.com/tools/seo-strategy-maker",
  "description": "Builds an SEO plan from your website: reads your pages, meta tags, schema, XML sitemap and robots.txt (Quick Audit or Full Site Audit), takes your target keywords and optional competitor URLs, and returns a keyword strategy, competitor gaps, a content calendar, a technical checklist and an 8-week roadmap, with an optional local SEO section.",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript. Works in modern browsers.",
  "isAccessibleForFree": true,
  "featureList": [
    "Quick Audit: homepage plus up to 8 pages; Full Site Audit: homepage plus up to 40 pages, preferring XML sitemap URLs",
    "Reads meta tags, schema markup, sitemap and robots.txt",
    "Target keyword strategy",
    "Optional competitor URLs and gap analysis",
    "Content calendar",
    "Technical SEO checklist",
    "8-week, week-by-week roadmap",
    "Optional local SEO and NAP consistency section"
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
  '@id': 'https://airanko.com/tools/seo-strategy-maker#faq',
  mainEntity: strategyFaqs.map(({ q, a }) => ({
    '@type': 'Question', name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function SeoStrategyMakerPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />      <Navbar />
      <BreadcrumbSchema items={[{ name: 'Tools', href: '/#tools' }, { name: 'SEO Strategy Maker', href: '/tools/seo-strategy-maker' }]} />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-card px-4 py-3 sm:px-6 lg:px-8 print:hidden" data-print-hide>
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Zap className="h-3.5 w-3.5 text-primary" />
            Ai Ranko
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/#tools" className="hover:text-foreground transition-colors">
            Tools
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">SEO Strategy Maker</span>
        </div>
      </div>

      <main>
        <SeoStrategyMakerTool />
      </main>

      <SeoStrategyMakerSeoSections />

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12 px-4 py-8 sm:px-6 lg:px-8 print:hidden" data-print-hide>
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="flex items-center" aria-label="Ai Ranko home">
            <img
              src="/images/ai-ranko-logo.webp"
              alt="Ai Ranko"
              className="h-7 w-auto"
            />
          </Link>
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Ai Ranko. AI-generated strategies — always validate with your own research.
          </p>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link>
            <Link href="/sitemap" className="hover:text-foreground transition-colors">Sitemap</Link>
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms-and-conditions" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
            <CookieSettingsLink className="hover:text-foreground transition-colors" />
          </nav>
        </div>
      </footer>
    </div>
  )
}
