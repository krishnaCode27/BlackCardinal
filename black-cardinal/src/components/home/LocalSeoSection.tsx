import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const localFocus = [
  {
    title: "Local visibility",
    copy: "Useful SEO and local search improvements help people in Morena understand what you offer and how to reach you.",
    href: "/services/seo",
    label: "Explore SEO Services in Morena",
  },
  {
    title: "A stronger digital presence",
    copy: "From a clear website to consistent social content, we connect the places where customers discover and evaluate your business.",
    href: "/services/web-development",
    label: "Explore Website Development Services",
  },
  {
    title: "Practical growth support",
    copy: "Google Ads, lead generation and brand identity work together to give local businesses a clearer path from attention to enquiry.",
    href: "/contact",
    label: "Talk about your goals",
  },
];

export function LocalSeoSection() {
  return (
    <section className="border-y border-white/[0.08] bg-[#0B0C0E] py-20 md:py-28" aria-labelledby="local-seo-heading">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8 xl:px-12">
        <div className="max-w-3xl">
          <div className="section-label-wrap">
            <span className="section-label-bar" aria-hidden="true" />
            <span className="section-label">LOCAL DIGITAL GROWTH</span>
          </div>
          <h2 id="local-seo-heading" className="mt-6 font-display text-3xl font-bold leading-tight text-white md:text-5xl">
            Why Choose Black Cardinal – Digital Marketing Agency in Morena
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#A5A5A5] md:text-lg">
            Local businesses need marketing that understands how people discover, compare and contact them. We combine local business context with SEO, social media growth, website development, online advertising, lead generation and brand identity work, so your digital presence feels consistent and useful.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {localFocus.map((item) => (
            <article key={item.title} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-[#A5A5A5]">{item.copy}</p>
              <Link href={item.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E32636] transition hover:text-white">
                {item.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
