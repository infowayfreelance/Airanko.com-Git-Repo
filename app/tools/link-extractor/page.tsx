import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, Zap } from 'lucide-react'
import Navbar from '@/components/navbar'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import LinkExtractorTool from '@/components/link-extractor/link-extractor-tool'
import LinkExtractorSeoSections, { linkExtractorFaqs } from '@/components/link-extractor-seo-sections'
import { CookieSettingsLink } from '@/components/cookie-consent/cookie-settings-link'

export const metadata: Metadata = {
  title: 'Free Link Extractor — Crawl & Export All Links | Ai Ranko',
  description:
    'Crawl a website and list its internal, external, nofollow and file links with their source pages, then export to CSV, JSON or TXT. Free, by Ai Ranko.',
  keywords:
    'link extractor, website crawler, extract all links, internal link checker, external link extractor, nofollow checker, seo link audit, broken link finder, sitemap crawler',
  alternates: {
    canonical: 'https://airanko.com/tools/link-extractor',
  },
  openGraph: {
    title: 'Free Link Extractor — Crawl & Export All Links | Ai Ranko',
    description:
      'Crawl a website and list its internal, external, nofollow and file links with their source pages, then export to CSV, JSON or TXT. Free, by Ai Ranko.',
    url: 'https://airanko.com/tools/link-extractor',
    siteName: 'AI Ranko',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image%20Resizer%20and%20converter%20tool%20open%20graph-airanko-fRSh9KtchB104ghNi32hTIxcT2OE87.webp',
        width: 1200,
        height: 630,
        alt: 'Free Link Extractor — Crawl & Export All Links | Ai Ranko',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Link Extractor — Crawl & Export All Links | Ai Ranko',
    description:
      'Crawl a website and list its internal, external, nofollow and file links with their source pages, then export to CSV, JSON or TXT. Free, by Ai Ranko.',
    images: [
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image%20Resizer%20and%20converter%20tool%20open%20graph-airanko-fRSh9KtchB104ghNi32hTIxcT2OE87.webp',
    ],
  },
}

const jsonLd = {"@context": "https://schema.org", "@type": "WebApplication", "@id": "https://airanko.com/tools/link-extractor#app", "name": "Link Extractor", "url": "https://airanko.com/tools/link-extractor", "description": "Crawl a website and list internal, external, nofollow and file links found in returned HTML. Sitemap discovery adds pages to the crawl queue. CSV and JSON include source pages and occurrence counts; TXT contains URLs only.", "applicationCategory": "UtilityApplication", "operatingSystem": "Any", "browserRequirements": "Requires JavaScript. Works in modern browsers.", "isAccessibleForFree": true, "featureList": ["Crawl up to 500 pages (100 by default), with depth 0–6 (3 by default)", "Sitemap.xml and robots.txt discovery", "Internal, external, nofollow and file link filters", "Source pages and occurrence counts", "Export filtered CSV with source pages and occurrence counts, full crawl JSON, or filtered URLs as TXT"], "offers": {"@type": "Offer", "price": "0", "priceCurrency": "GBP"}, "provider": {"@id": "https://airanko.com/#organization"}}

const faqJsonLd = {
 "@context": "https://schema.org", "@type": "FAQPage", "@id": "https://airanko.com/tools/link-extractor#faq",
 mainEntity: linkExtractorFaqs.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } }))
}

export default function LinkExtractorPage() {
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
      <BreadcrumbSchema items={[{ name: 'Tools', href: '/#tools' }, { name: 'Link Extractor', href: '/tools/link-extractor' }]} />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-card px-4 py-3 sm:px-6 lg:px-8">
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
          <span className="text-foreground font-medium">Link Extractor</span>
        </div>
      </div>

      <main>
        <LinkExtractorTool />
      </main>

      <LinkExtractorSeoSections />

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="flex items-center" aria-label="Ai Ranko home">
            <img
              src="/images/ai-ranko-logo.webp"
              alt="Ai Ranko"
              className="h-7 w-auto"
            />
          </Link>
          <p className="text-sm text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Ai Ranko. Pages are fetched server-side and never stored.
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
