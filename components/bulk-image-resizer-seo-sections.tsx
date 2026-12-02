import {
  Upload,
  SlidersHorizontal,
  Download,
  FileImage,
  Layers,
  Minimize2,
  Globe,
  ShieldCheck,
  Sparkles,
  Zap,
  Gauge,
  Activity,
  Database,
  Smile,
  ShoppingBag,
  PenSquare,
  Share2,
  Palette,
  Monitor,
  CheckCircle2,
  FileType2,
} from 'lucide-react'

// ─── Section: About ─────────────────────────────────────────────────────────

// ─── Section: Key Features ──────────────────────────────────────────────────

const features = [
  {
    icon: Layers,
    title: 'Bulk Image Resizing',
    desc: 'Resize multiple images at once without editing files individually.',
  },
  {
    icon: FileImage,
    title: 'Batch Image Conversion',
    desc: 'Convert images to PNG, JPEG or WebP in one run. GIF is offered but depends on browser canvas encoding.',
  },
  {
    icon: Minimize2,
    title: 'Image Compression',
    desc: 'Reduce image file size for faster loading and better performance.',
  },
  {
    icon: Globe,
    title: 'WebP Support',
    desc: 'Convert images to WebP for website images.',
  },
  {
    icon: Sparkles,
    title: 'Quality Control',
    desc: 'Choose a JPEG or WebP quality setting to balance file size and clarity, then check the result.',
  },
  {
    icon: Zap,
    title: 'Browser Processing',
    desc: 'Process images directly in your browser without installing software.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy Protection',
    desc: 'Images are processed in your browser.',
  },
  {
    icon: FileType2,
    title: 'Multiple Format Support',
    desc: 'Accepts browser-decodable images including PNG, JPEG, WebP, GIF and BMP. Animation is not preserved.',
  },
]

// ─── Section: How to Use ────────────────────────────────────────────────────

const steps = [
  {
    icon: Upload,
    step: '01',
    title: 'Add Your Images',
    desc: 'Select multiple images from your device in supported formats. They are read locally, not uploaded.',
  },
  {
    icon: SlidersHorizontal,
    step: '02',
    title: 'Choose Resize Settings',
    desc: 'Set the global resize percentage, format and quality, or enter dimensions in each image’s settings.',
  },
  {
    icon: FileImage,
    step: '03',
    title: 'Select Output Format',
    desc: 'Select PNG, JPEG or WebP in the formats listed above. Check browser support before choosing GIF.',
  },
  {
    icon: Download,
    step: '04',
    title: 'Download Optimised Images',
    desc: 'Download All saves separate files, not a ZIP. Check filenames and allow multiple downloads if your browser asks.',
  },
]

// ─── Section: Best Use Cases ────────────────────────────────────────────────

const useCases = [
  {
    icon: Monitor,
    title: 'Website Optimisation',
    desc: 'Resize and compress website images for faster loading and better user experience.',
  },
  {
    icon: ShoppingBag,
    title: 'Ecommerce Product Images',
    desc: 'Prepare product photos for online stores at one consistent size using per-image dimensions.',
  },
  {
    icon: PenSquare,
    title: 'Blog Images',
    desc: 'Convert and resize blog images to the width your blog layout uses.',
  },
  {
    icon: Share2,
    title: 'Social Media Posts',
    desc: 'Resize images for Instagram, Facebook, LinkedIn and other platforms.',
  },
  {
    icon: Palette,
    title: 'Graphic Design Workflow',
    desc: 'Batch process multiple design assets quickly and efficiently.',
  },
]

// ─── Section: SEO & Performance Benefits ────────────────────────────────────

const seoBenefits = [
  {
    icon: Gauge,
    title: 'Faster Loading Speed',
    desc: 'Compressed and resized images help pages load more quickly on all devices.',
  },
  {
    icon: Activity,
    title: 'Page Loading',
    desc: 'Smaller images can help pages load faster, one of the things page experience reports measure.',
  },
  {
    icon: Database,
    title: 'Reduced Bandwidth Usage',
    desc: 'Smaller image files use less data and improve website efficiency.',
  },
  {
    icon: Smile,
    title: 'Improved User Experience',
    desc: 'Smaller images help visitors see your content sooner.',
  },
]

// ─── Section: Why Choose Bullets ────────────────────────────────────────────

const whyChoose = [
  'Process multiple images online without software installation or signup.',
  'Resize, compress and convert images for free.',
  'Works directly in your browser for in-browser processing.',
  'Designed for bloggers, businesses, ecommerce stores, designers, and website owners.',
]


export const bulkImageFaqs = [
  {
    "q": "What is a bulk image resizer & converter?",
    "a": "A bulk image resizer & converter helps you resize, compress and convert multiple images at the same time. It saves time by processing all selected images together instead of editing them one by one. Ai Ranko accepts PNG, JPEG, WebP, GIF and BMP where your browser can decode them."
  },
  {
    "q": "Is the bulk image resizer free to use?",
    "a": "Yes. Ai Ranko's bulk image resizer & converter is free, with no signup and no watermark."
  },
  {
    "q": "Are my images uploaded to a server?",
    "a": "No. Resizing and conversion happen in your browser using local file data and canvas, so the tool does not upload your images to a server."
  },
  {
    "q": "Which image formats are supported?",
    "a": "You can add image files your browser can decode, including PNG, JPEG, WebP, GIF and BMP. The output menu offers PNG, JPEG, WebP and GIF; browser canvas support determines the encoded format, and an unsupported GIF export can fall back to PNG. Animation is not preserved. Use PNG, JPEG or WebP for a predictable batch output and check the downloaded files."
  },
  {
    "q": "Can I convert images to WebP in bulk?",
    "a": "Yes. Choose WebP as the global output format and remove any per-image format overrides to apply it throughout the batch. WebP is one of the image formats Google Search supports (Google Search Central)."
  },
  {
    "q": "How many images can I resize at once?",
    "a": "There is no fixed file-count or file-size limit in the tool. Because the work happens in your browser, very large batches or very large photos need more memory and take longer. On a phone or an older laptop, resize them in smaller groups."
  },
  {
    "q": "Can I give every image the same size?",
    "a": "Yes, by setting the same width and height in each image's settings. With its aspect ratio locked, changing one dimension adjusts the other; unlock it to enter an exact width and height, which can stretch the image. Global percentage scaling works across the batch, but the global width, height and preset fields currently do not control the processed dimensions."
  },
  {
    "q": "Can I set a different size for one image?",
    "a": "Yes. Use the per-image settings on that image to change its size or format while the rest of the batch keeps the global settings."
  },
  {
    "q": "Will resizing reduce image quality?",
    "a": "Making an image smaller keeps it sharp in most cases; making it larger than the original can make it look soft or blurry. Saving as JPEG or WebP at a lower quality setting makes the file smaller but can show artefacts, so check a few images before you download the whole batch."
  },
  {
    "q": "How do I download all the images?",
    "a": "Click Download All to process the batch and download each image as a separate file, not a ZIP. Your browser may ask you to allow multiple downloads. You can also use Download on an individual image. Check each Filename field before downloading so its extension matches the output format you selected."
  },
  {
    "q": "What size should images be for a website?",
    "a": "Use the largest size the image is actually shown at on the page, not the size straight from the camera. Images are often the largest part of a page's size, and oversized files make pages slow to load (Google Search Central). Our image resizer is easier for a single image you also want to crop."
  },
  {
    "q": "Should I resize or compress my images?",
    "a": "Usually both. Resizing reduces the pixel dimensions; compression reduces the file size at those dimensions. Resize first to the size you need, then choose a quality setting that keeps the image sharp."
  },
  {
    "q": "Does the tool rename my files?",
    "a": "Each image has an editable Filename field. Its initial name uses a lowercase, hyphenated version of the original name, the original width and height, and a .webp extension. Changing size or format does not automatically update that field, so edit it before downloading. If the field is empty, the tool generates a name from the processed dimensions and selected format. Short, descriptive file names give Google a light clue about what an image shows (Google Search Central)."
  },
  {
    "q": "Do I need to install anything?",
    "a": "No. The tool works in a modern browser on desktop or mobile. You don't need to install software or create an account."
  }
]

function FaqAnswer({ text }: { text: string }) {
  return <>{text.split(/(Google Search Central|image resizer)/g).map((part, i) =>
    part === 'Google Search Central' ? <a key={i} href="https://developers.google.com/search/docs/appearance/google-images" target="_blank" rel="noopener" className="text-primary hover:underline">{part}</a> :
    part === 'image resizer' && text.startsWith('Use the largest size') ? <a key={i} href="/tools/image-resizer" className="text-primary hover:underline">{part}</a> : part
  )}</>
}

export default function BulkImageResizerSeoSections() {
  return (
    <div className="border-t border-border bg-background">

      {/* ── About ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
            What Is a Bulk Image Resizer &amp; Converter?
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              A bulk image resizer &amp; converter helps you resize, compress, and convert multiple images at the same time. It saves time by processing all selected images together instead of editing them one by one.
            </p>
            <p>
              Ai Ranko&apos;s tool works in your browser and accepts PNG, JPEG, WebP, GIF and BMP where your browser can decode them. It&apos;s useful for websites, online shops, blogs and social media images. This batch image resizer lets you resize images in bulk with shared percentage, format and quality settings, plus per-image dimensions.
            </p>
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
              Resize, convert and optimise multiple images with batch tools for websites, shops and social media.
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

      {/* ── Why Use This Tool ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
                Why Use This Tool?
              </h2>
              <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  Save time by resizing and converting multiple images in one process instead of editing files manually.
                </p>
                <p>
                  Smaller, correctly sized images help pages load faster. The tool is built for bloggers, online shops, designers, developers and social media creators.
                </p>
                <p>
                  Use bulk resize for websites, product pages, ads and social platforms in one batch.
                </p>
              </div>
            </div>
            <ul className="flex flex-col gap-3">
              {[
                'Resize and convert images in a single workflow',
                'Prepare images at the size your pages actually show them',
                'Built for bloggers, designers, and ecommerce stores',
                'Optimise images for ads and social platforms',
                'No software, no signup, no watermark',
              ].map((text) => (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── How to Use ── */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
              How to Use the Tool
            </h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              Resize, convert, and download multiple images in four simple steps.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.step}
                  className="relative flex flex-col items-start gap-4 rounded-2xl border border-border bg-background p-6 shadow-sm"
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

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">Getting a Mixed Batch to One Size</h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>Photos from different cameras and phones rarely share the same shape. Choose the method that fits your goal:</p>
            <ul className="flex flex-col gap-3">
              <li><strong>Keep the shape:</strong> in each image&apos;s settings, leave the aspect ratio locked and change one dimension. The other dimension adjusts to match. There is no automatic fit-within-box mode.</li>
              <li><strong>Exact size:</strong> unlock the aspect ratio in each image&apos;s settings and enter the same width and height for every file. This can stretch images that started a different shape.</li>
              <li><strong>Percentage:</strong> use the global percentage to scale images without individual dimension overrides by the same share of their original size. This is useful when the originals vary a lot.</li>
              <li><strong>One image needs something different?</strong> Change it in its per-image settings and leave the rest on the global percentage, format and quality settings.</li>
            </ul>
            <p>The global width, height and preset fields currently do not control the processed dimensions. Use per-image dimensions for exact sizes. Check two or three results before you download the whole batch.</p>
</div>
        </div>
      </section>

      {/* ── Best Use Cases ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
              Best Use Cases
            </h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              For online shops, blogs and social media images.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((u) => {
              const Icon = u.icon
              return (
                <div
                  key={u.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">{u.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{u.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">Large Batches and Your Device</h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base"><p>The tool has no fixed file-count or file-size limit, because images are processed on your device rather than on a server. That means the practical limit is your browser&apos;s memory: dozens of large photos on a phone can slow things down. If that happens, resize in smaller groups, close other tabs, or reduce the size of the originals first.</p></div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">Resize, Compress or Convert? Choosing the Right Settings</h2>
          <div className="mt-5 flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <ul className="flex flex-col gap-3">
              <li><strong>Resize</strong> when the image is larger than it will ever be shown. Use the largest width your page or platform displays it at.</li>
              <li><strong>Compress</strong> when the size is right but the file is still heavy. Lower the JPEG or WebP quality a little and check the result for blur or blocky areas.</li>
              <li><strong>Convert</strong> when you need a different format: WebP is often smaller than JPEG or PNG at similar quality, and Google Search supports BMP, GIF, JPEG, PNG, WebP, SVG and AVIF images (<a href="https://developers.google.com/search/docs/appearance/google-images" target="_blank" rel="noopener" className="text-primary hover:underline">Google Search Central</a>). These are Google&apos;s supported formats, not a list of this tool&apos;s output options.</li>
              <li><strong>Name files clearly:</strong> edit the Filename field before downloading, for example <code>blue-running-shoes.webp</code>. Match its extension to your output format and check the saved file. Google says a short, descriptive file name gives it a light clue about the image (<a href="https://developers.google.com/search/docs/appearance/google-images" target="_blank" rel="noopener" className="text-primary hover:underline">Google Search Central</a>).</li>
            </ul>
            <p>Need to crop or resize a single image? Use the <a href="/tools/image-resizer" className="text-primary hover:underline">image resizer</a>.</p>
</div>
        </div>
      </section>

      {/* ── SEO & Performance Benefits ── */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl">
              Why Image Size Matters for Your Pages
            </h2>
            <p className="mt-2 text-muted-foreground text-pretty">
              Images are often the largest part of a page&apos;s size, so oversized images make pages slow to load (<a href="https://developers.google.com/search/docs/appearance/google-images" target="_blank" rel="noopener" className="text-primary hover:underline">Google Search Central</a>).
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {seoBenefits.map((b) => {
              const Icon = b.icon
              return (
                <div
                  key={b.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl text-center">Frequently Asked Questions</h2>
          <div className="mt-8 flex flex-col gap-3">
            {bulkImageFaqs.map(({ q, a }) => (
              <details key={q} className="group rounded-xl border border-border bg-card overflow-hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 text-left list-none">
                  <h3 className="font-heading text-sm font-semibold text-foreground sm:text-base">{q}</h3>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground"><FaqAnswer text={a} /></p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Ai Ranko ── */}
      <section className="border-t border-border bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground text-balance sm:text-3xl text-center">
            Why Choose Ai Ranko&apos;s Bulk Image Resizer?
          </h2>
          <p className="mt-4 text-center text-muted-foreground text-pretty">
            Ai Ranko makes bulk image resizing and conversion simple for everyone.
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {whyChoose.map((text) => (
              <li
                key={text}
                className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                </span>
                <span className="text-sm font-medium text-foreground leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  )
}
