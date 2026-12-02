import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, Zap } from 'lucide-react'
import Navbar from '@/components/navbar'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import BulkImageResizerTool from '@/components/bulk-image-resizer/bulk-image-resizer-tool'
import BulkImageResizerSeoSections, { bulkImageFaqs } from '@/components/bulk-image-resizer-seo-sections'
import { CookieSettingsLink } from '@/components/cookie-consent/cookie-settings-link'

export const metadata: Metadata = {
  title: "Bulk Image Resizer: Resize & Convert Images Free | Ai Ranko",
  description:
    "Resize, compress and convert many images at once, free, in your browser. Batch percentage scaling and per-image sizes. No signup, no watermark.",
  keywords:
    'bulk image resizer, bulk image converter, batch image resize, resize multiple images, compress images in bulk, convert images online, bulk webp converter',
  alternates: {
    canonical: 'https://airanko.com/tools/bulk-image-resizer',
  },
  openGraph: {
    title: "Bulk Image Resizer: Resize & Convert Images Free | Ai Ranko",
    description:
    "Resize, compress and convert many images at once, free, in your browser. Batch percentage scaling and per-image sizes. No signup, no watermark.",
    url: 'https://airanko.com/tools/bulk-image-resizer',
    siteName: 'Ai Ranko',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image%20Resizer%20and%20converter%20tool%20open%20graph-airanko-fRSh9KtchB104ghNi32hTIxcT2OE87.webp',
        width: 1200,
        height: 630,
        alt: 'Free Bulk Image Resizer, Compressor & Converter — Ai Ranko',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Bulk Image Resizer: Resize & Convert Images Free | Ai Ranko",
    description:
    "Resize, compress and convert many images at once, free, in your browser. Batch percentage scaling and per-image sizes. No signup, no watermark.",
    images: [
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image%20Resizer%20and%20converter%20tool%20open%20graph-airanko-fRSh9KtchB104ghNi32hTIxcT2OE87.webp',
    ],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://airanko.com/tools/bulk-image-resizer#app",
  "name": "Bulk Image Resizer & Converter",
  "url": "https://airanko.com/tools/bulk-image-resizer",
  "description": "Resize, compress and convert multiple images at once in the browser, with global percentage, format and quality settings or per-image dimensions. No signup and no watermark.",
  "applicationCategory": "MultimediaApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript. Works in modern browsers.",
  "isAccessibleForFree": true,
  "featureList": [
    "Resize a batch by percentage",
    "Per-image size and format settings",
    "Convert to PNG, JPEG or WebP; GIF option depends on browser canvas encoding",
    "JPEG and WebP quality setting",
    "Download All saves separate files; individual downloads also available",
    "Editable output filenames",
    "Processing in the browser"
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
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://airanko.com/tools/bulk-image-resizer#faq',
  mainEntity: bulkImageFaqs.map(({ q, a }) => ({
    '@type': 'Question', name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function BulkImageResizerPage() {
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
      <BreadcrumbSchema items={[{ name: 'Tools', href: '/#tools' }, { name: 'Bulk Image Resizer', href: '/tools/bulk-image-resizer' }]} />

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
          <span className="text-foreground font-medium">Bulk Image Resizer</span>
        </div>
      </div>

      <main>
        <BulkImageResizerTool />
      </main>

      <BulkImageResizerSeoSections />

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
            &copy; {new Date().getFullYear()} Ai Ranko. Your images never leave your device.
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
