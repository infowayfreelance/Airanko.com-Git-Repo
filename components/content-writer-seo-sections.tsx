import Link from 'next/link'
import {
  PenLine,
  SlidersHorizontal,
  ShieldCheck,
  Rocket,
  Star,
  Brain,
  HelpCircle,
  CheckSquare,
  FileText,
  ListChecks,
  TrendingUp,
  Zap,
  BookOpen,
  Clock,
  Target,
  ChevronDown,
} from 'lucide-react'

// ─── How It Works ────────────────────────────────────────────────────────────

const steps = [
  {
    icon: PenLine,
    step: '01',
    title: 'Enter Your Topic',
    desc: 'Type your main topic and the primary keyword you want to rank for. Add secondary keywords or let the AI suggest them automatically.',
  },
  {
    icon: SlidersHorizontal,
    step: '02',
    title: 'Set Your Preferences',
    desc: 'Choose your content type, tone, format, and target audience. Control length, audience and brand voice in one place.',
  },
  {
    icon: ShieldCheck,
    step: '03',
    title: 'Add E-E-A-T Signals',
    desc: 'Define your experience, expertise and author credentials. The draft uses this to show who is writing and why they know the subject.',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Generate & Publish',
    desc: 'Get a structured draft with an FAQ section, draft FAQ markup and a suggested pre-publish checklist — copy or download it.',
  },
]

// ─── Key Features ────────────────────────────────────────────────────────────

const features = [
  {
    icon: Star,
    title: 'Experience & Author Details',
    desc: 'The brief asks for your experience and credentials so the draft can mention them; you add the real proof.',
  },
  {
    icon: Brain,
    title: 'Direct-Answer Structure',
    desc: 'Clear headings and short answers near the top of each section, so readers find what they came for.',
  },
  {
    icon: HelpCircle,
    title: 'FAQ Section & Markup',
    desc: 'Generates an FAQ section and draft FAQPage markup. Check that the markup matches the visible questions before publishing.',
  },
  {
    icon: CheckSquare,
    title: 'People-First Brief',
    desc: 'The steps ask who the article is for and what they need, so the draft answers a real question.',
  },
  {
    icon: FileText,
    title: 'Tone & Format Control',
    desc: 'Choose from 10 content types and customise tone, length and audience. One tool for blog posts, landing pages, product reviews and more.',
  },
  {
    icon: ListChecks,
    title: 'Pre-Publish SEO Checklist',
    desc: 'Get AI-suggested publishing actions, such as adding author details, verifying facts and replacing placeholder images. Check keyword placement, meta tags, links and readability yourself.',
  },
]

// ─── Why Quality Content Matters ─────────────────────────────────────────────

const benefitPoints = [
  { icon: TrendingUp, text: 'A clear structure for every content type' },
  { icon: Star, text: 'Room for your experience and author details' },
  { icon: Target, text: 'An FAQ section to check against its markup' },
  { icon: BookOpen, text: 'A checklist before you publish' },
  { icon: Clock, text: 'A first draft to edit, fact-check and build on' },
]

export const writerFaqs = [
  {
    "q": "What is Ai Ranko's AI Content Writer?",
    "a": "A free, browser-based tool that turns a topic and keyword into a structured draft: headings, body copy, an FAQ section with FAQPage markup and an AI-suggested pre-publish SEO checklist. You choose the content type, audience, tone and length, then edit the draft before you publish."
  },
  {
    "q": "Is the AI Content Writer free to use?",
    "a": "Yes, it is free. You can generate and copy a full article as a guest without an account, subscription or card. No daily generation counter or limit is implemented in this tool’s code; hosting and service limits can still apply."
  },
  {
    "q": "How is this different from a general AI chat tool?",
    "a": "You don't have to write a prompt. The four steps (topic, audience, experience and details) collect what a good brief needs, and the output comes back as a structured article with headings, an FAQ section, FAQPage markup and a suggested pre-publish checklist, rather than a block of text."
  },
  {
    "q": "What types of content can I generate?",
    "a": "Blog posts, in-depth guides, how-to tutorials, listicles, comparison articles, product reviews, service pages, landing page copy, pillar pages and news updates."
  },
  {
    "q": "Will content from this tool rank on Google?",
    "a": "No tool can promise rankings. Google says it rewards original, helpful, people-first content however it is produced (Google Search Central: Google Search and AI-generated content). Use the draft as a starting point, add your own experience and facts, and check it against the pre-publish checklist."
  },
  {
    "q": "What is E-E-A-T and why does it matter?",
    "a": "E-E-A-T stands for experience, expertise, authoritativeness and trustworthiness. Google uses it to describe what helpful, reliable content looks like (Creating helpful, reliable, people-first content). The tool asks for your experience and credentials so the draft can mention them, but the real proof — your examples, results and photos — has to come from you."
  },
  {
    "q": "Can this tool help me appear in AI Overviews?",
    "a": "It structures drafts with clear headings and direct answers, which helps readers and search features alike. Google says the same SEO best practices apply to its AI features, with no special optimisation required (Google Search Central: AI features and your website)."
  },
  {
    "q": "Do I need any SEO knowledge to use this tool?",
    "a": "No. The steps ask for your topic, primary keyword, audience and format. The AI supplies suggested pre-publish actions, such as adding author details, verifying facts and replacing placeholder image URLs. It does not automatically verify your published page’s keyword placement, meta tags, links or readability. Review those yourself before publishing."
  },
  {
    "q": "How long does it take to generate an article?",
    "a": "Generation time varies with article length and service response. The code does not provide a measured typical completion time. Allow time to fill in the four steps, wait for the draft and review it before publishing."
  },
  {
    "q": "Does the generated content have any watermark or restrictions?",
    "a": "There is no watermark added to the copied or downloaded draft. Usage is subject to the Terms and Conditions: they prohibit unlawful or infringing use and require prior written consent to resell or commercially redistribute the tools or their output. Review and verify generated text before using it; do not assume unrestricted usage rights."
  },
  {
    "q": "Does Google penalise AI-generated content?",
    "a": "Not for being AI-generated. Google's guidance focuses on the quality of content rather than how it is produced (Google Search Central). What breaks its rules is publishing many pages mainly to manipulate rankings, which its spam policies call scaled content abuse (Google spam policies)."
  },
  {
    "q": "Should I edit the article before I publish it?",
    "a": "Yes. Check every fact, figure and name, add your own examples and photos, cut anything that doesn't help the reader, and make sure the page answers the question in the title. The footer note on this page says the same: always fact-check and add your real expertise before publishing."
  },
  {
    "q": "Will the FAQ markup give me FAQ rich results?",
    "a": "Probably not on its own. Since August 2023, Google shows FAQ rich results mainly for well-known, authoritative government and health websites (Google Search Central: changes to HowTo and FAQ rich results). The FAQ section is still useful for readers, so keep it if it answers real questions."
  },
  {
    "q": "Can I use it to improve a page I've already written?",
    "a": "For an existing page, use the Content Optimizer instead. Then check your title and description with the meta title and description pixel generator and our guide to writing meta titles and descriptions."
  }
]

const answerLinks: Record<string, string> = {
  "Google Search Central: Google Search and AI-generated content": "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content",
  "Creating helpful, reliable, people-first content": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  "Google Search Central: AI features and your website": "https://developers.google.com/search/docs/appearance/ai-features",
  "Google Search Central: changes to HowTo and FAQ rich results": "https://developers.google.com/search/blog/2023/08/howto-faq-changes",
  "Google Search Central": "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content",
  "Google spam policies": "https://developers.google.com/search/docs/essentials/spam-policies",
  "Content Optimizer": "/tools/content-optimizer",
  "meta title and description pixel generator": "/tools/meta-title-description-pixel-generator",
  "writing meta titles and descriptions": "/blog/how-to-write-meta-titles-and-descriptions",
  "Terms and Conditions": "/terms-and-conditions"
}

function FaqAnswer({ text }: { text: string }) {
  return <>{text.split(/(Google Search Central: Google Search and AI-generated content|Google Search Central: changes to HowTo and FAQ rich results|Google Search Central: AI features and your website|Creating helpful, reliable, people-first content|Google Search Central|Google spam policies|Content Optimizer|meta title and description pixel generator|writing meta titles and descriptions|Terms and Conditions)/g).map((part, i) => {
    const href = answerLinks[part]
    return href ? <a key={i} href={href} className="text-primary hover:underline" {...(href.startsWith('https:') ? { target: '_blank', rel: 'noopener' } : {})}>{part}</a> : part
  })}</>
}

export default function ContentWriterSeoSections() {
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
              Four simple steps from topic to a structured first draft.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
              What you get with every draft.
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

      {/* ── Why Quality Content Matters ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
                Why Quality Matters More Than How Content Is Made
              </h2>
              <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  Google says its focus is on the quality of content rather than how it is produced (<a href="https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" target="_blank" rel="noopener" className="text-primary hover:underline">Google Search Central</a>). Thin pages published at scale to manipulate rankings break its spam policies, whoever writes them (<a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener" className="text-primary hover:underline">Google spam policies</a>).
                </p>
                <p>
                  This tool gives you a structured, people-first draft. Your experience, your facts and your edits are what make it worth ranking.
                </p>
              </div>
            </div>
            <ul className="flex flex-col gap-3">
              {benefitPoints.map((b) => {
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
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">A Simple Workflow for AI-Assisted SEO Articles</h2>
          <ol className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li><strong>1. Pick one question</strong> your reader has and one primary keyword.</li>
            <li><strong>2. Generate a draft</strong> with the right content type and audience.</li>
            <li><strong>3. Edit for experience:</strong> add what you&apos;ve seen, done or tested, and remove anything generic.</li>
            <li><strong>4. Fact-check</strong> every claim against a source you trust.</li>
            <li><strong>5. Write the title and description</strong> with the <Link href="/tools/meta-title-description-pixel-generator" className="text-primary hover:underline">meta title and description pixel generator</Link>; see <Link href="/blog/how-to-write-meta-titles-and-descriptions" className="text-primary hover:underline">how to write meta titles and descriptions</Link>.</li>
            <li><strong>6. Improve older pages</strong> with the <Link href="/tools/content-optimizer" className="text-primary hover:underline">Content Optimizer</Link> rather than writing them again from scratch.</li>
          </ol>
        </div>
      </section>

      {/* ── Writer and Editor Responsibilities ── */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">What the Writer Does, and What&apos;s Still Up to You</h2>
            <p className="mt-2 text-muted-foreground text-pretty">Use the draft as a starting point and review it before publishing.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-background">
                <th className="px-5 py-4 text-left font-heading font-semibold text-foreground w-2/5">Step</th>
                <th className="px-5 py-4 text-center font-heading font-semibold text-primary w-1/5">The AI Content Writer</th>
                <th className="px-5 py-4 text-center font-heading font-semibold text-muted-foreground w-1/5">You</th>
              </tr></thead>
              <tbody>
                {[
                  ['Brief', 'Collects topic, keyword, audience, format, tone and length', 'Choose a topic you know and a keyword people search for'],
                  ['Structure', 'Builds headings, intro and direct answers', 'Check the order matches what your reader needs first'],
                  ['Experience', 'Makes room for your experience and credentials', 'Add real examples, results, photos and quotes'],
                  ['Facts', 'Writes a first draft', 'Check every fact, figure, date and name'],
                  ['FAQ', 'Writes an FAQ section with draft FAQPage markup', 'Keep questions people really ask and check the markup matches'],
                  ['Publishing', 'Gives suggested pre-publish actions', 'Write the title and meta, add internal links, publish'],
                ].map(([step, writer, you], i) => (
                  <tr key={step} className={`border-b border-border last:border-0 ${i % 2 === 0 ? 'bg-card' : 'bg-background'}`}>
                    <td className="px-5 py-3.5 font-medium text-foreground">{step}</td>
                    <td className="px-5 py-3.5 text-center">{writer}</td>
                    <td className="px-5 py-3.5 text-center">{you}</td>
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
            From Keyword to First Draft in Your Browser
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Whether you need a quick <strong className="text-foreground">AI content writer</strong> to draft a blog post, or want to build a full SEO article with schema markup and experience details, Ai Ranko gives you a structured first draft in one place. No prompts to engineer, no plugins to install — just a structured draft in your browser, ready for your edits.
            </p>
            <p>Add your experience and author details in step 3, and the draft will make room for them — the proof still comes from you.</p>
            <p>Each draft uses clear headings and direct answers, which helps readers and is consistent with Google&apos;s guidance for its AI features (<a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener" className="text-primary hover:underline">Google Search Central</a>).</p>
            <p>Write for real people first; use the suggested checklist as a reminder, then check keyword placement, meta tags, internal links and readability yourself.</p>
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
              Everything you need to know about Ai Ranko&apos;s AI Content Writer.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {writerFaqs.map((faq, i) => (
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
