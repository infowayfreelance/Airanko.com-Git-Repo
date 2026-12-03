import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, Zap } from 'lucide-react'
import Navbar from '@/components/navbar'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import ContentWriterTool from '@/components/content-writer/content-writer-tool'
import ContentWriterSeoSections, { writerFaqs } from '@/components/content-writer-seo-sections'
import { CookieSettingsLink } from '@/components/cookie-consent/cookie-settings-link'

export const metadata: Metadata = {
  title: 'AI Content Writer — Free SEO Article Generator | Ai Ranko',
  description: "Free AI content writer: turn a topic and keyword into a structured SEO draft with headings, FAQs and a pre-publish checklist. Edit it, then publish.",
  keywords:
    'AI content writer, free SEO article generator, E-E-A-T content, AI Overviews SEO, helpful content system, FAQ schema generator, AI blog writer 2025, Google 2025 content',
  alternates: {
    canonical: 'https://airanko.com/tools/content-writer',
  },
  openGraph: {
    title: 'AI Content Writer — Free SEO Article Generator | Ai Ranko',
    description: "Free AI content writer: turn a topic and keyword into a structured SEO draft with headings, FAQs and a pre-publish checklist. Edit it, then publish.",
    url: 'https://airanko.com/tools/content-writer',
    siteName: 'Ai Ranko',
    images: [
      {
        url: 'https://airanko.com/ai-ranko-og.webp',
        width: 1200,
        height: 630,
        alt: 'AI Content Writer — Ai Ranko',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Content Writer — Free SEO Article Generator | Ai Ranko',
    description: "Free AI content writer: turn a topic and keyword into a structured SEO draft with headings, FAQs and a pre-publish checklist. Edit it, then publish.",
    images: [
      'https://airanko.com/ai-ranko-og.webp',
    ],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://airanko.com/tools/content-writer#app",
  "name": "AI Content Writer",
  "url": "https://airanko.com/tools/content-writer",
  "description": "Free AI content writer that turns a topic and keyword into a structured SEO draft with headings, an FAQ section, FAQPage markup and a pre-publish checklist.",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript. Works in modern browsers.",
  "inLanguage": "en-GB",
  "featureList": [
    "10 content types",
    "Tone, length and audience control",
    "Experience and author details in the brief",
    "FAQ section and draft FAQPage markup for review",
    "AI-suggested pre-publish checklist",
    "Copy or download the draft"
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
  '@id': 'https://airanko.com/tools/content-writer#faq',
  mainEntity: writerFaqs.map(({ q, a }) => ({
    '@type': 'Question', name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function ContentWriterPage() {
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
      <BreadcrumbSchema items={[{ name: 'Tools', href: '/#tools' }, { name: 'Content Writer', href: '/tools/content-writer' }]} />

      {/* Breadcrumb */}
      <div
        className="border-b border-border bg-card px-4 py-3 sm:px-6 lg:px-8 print:hidden"
        data-print-hide
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="flex items-center gap-1.5 transition-colors hover:text-foreground">
            <Zap className="h-3.5 w-3.5 text-primary" />
            Ai Ranko
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/#tools" className="transition-colors hover:text-foreground">
            Tools
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-foreground">AI Content Writer</span>
        </div>
      </div>

      <main>
        <ContentWriterTool />
      </main>

      <ContentWriterSeoSections />

      {/* Footer */}
      <footer
        className="mt-12 border-t border-border bg-card px-4 py-8 sm:px-6 lg:px-8 print:hidden"
        data-print-hide
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="flex items-center" aria-label="Ai Ranko home">
            <img
              src="/images/ai-ranko-logo.webp"
              alt="Ai Ranko"
              className="h-7 w-auto"
            />
          </Link>
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Ai Ranko. AI-generated content —
            always fact-check and add your real expertise before publishing.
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
