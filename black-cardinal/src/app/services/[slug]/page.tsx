import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { legacyServiceSlugs, services } from "@/config/services";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (legacyServiceSlugs[slug]) {
    return {
      title: "Service page",
      robots: { index: false, follow: true },
    };
  }
  const service = services.find((item) => item.slug === slug);
  return service
    ? {
        title: { absolute: service.seoTitle },
        description: service.seoDescription,
        keywords: [service.primaryKeyword, ...service.secondaryKeywords],
        alternates: { canonical: `/services/${service.slug}` },
        openGraph: {
          title: service.seoTitle,
          description: service.seoDescription,
          url: `/services/${service.slug}`,
          siteName: siteConfig.name,
          type: "website",
          locale: "en_IN",
          images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${service.title} by ${siteConfig.name}` }],
        },
        twitter: {
          card: "summary_large_image",
          title: service.seoTitle,
          description: service.seoDescription,
          images: ["/opengraph-image"],
        },
      }
    : {};
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (legacyServiceSlugs[slug]) {
    const destination = legacyServiceSlugs[slug];
    const service = services.find((item) => item.slug === destination);
    if (service) {
      permanentRedirect(`/services/${service.slug}`);
    }
  }
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 4);
  const canonicalUrl = `${siteConfig.url}/services/${service.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.primaryKeyword,
      description: service.seoDescription,
      url: canonicalUrl,
      provider: { "@type": "ProfessionalService", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Morena" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: canonicalUrl },
      ],
    },
  ];

  return (
    <div className="service-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className="service-detail-hero">
        <div className="service-detail-container">
          <p className="service-detail-eyebrow">Black Cardinal / Services</p>
          <h1>{service.primaryKeyword}</h1>
          <p className="service-detail-lead">{service.short} Black Cardinal provides this support for businesses in Morena and beyond.</p>
          <div className="service-example">
            <span>Simple example</span>
            <p>{service.example}</p>
          </div>
          <Link className="service-detail-cta" href="#enquiry">
            Discuss this service <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          {service.slug === "influencer-marketing" && (
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white" href="/influencers">
              View creator portfolio <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      <section className="service-detail-section">
        <div className="service-detail-container service-opportunity">
          <div>
            <p className="service-detail-eyebrow">What this means</p>
            <h2>How this can help <span>your business.</span></h2>
          </div>
          <p className="service-detail-copy">{service.intro}</p>
        </div>
      </section>

      <section className="service-detail-section service-detail-section-dark">
        <div className="service-detail-container">
          <div className="service-detail-heading">
            <p className="service-detail-eyebrow">What we can do</p>
            <h2>Clear help, <span>step by step.</span></h2>
          </div>
          <ul className="service-offering-list">
            {service.offerings.map((offering, index) => (
              <li key={offering}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{offering}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="service-detail-section">
        <div className="service-detail-container">
          <div className="service-detail-heading">
            <p className="service-detail-eyebrow">How it works</p>
            <h2>A simple path <span>from start to finish.</span></h2>
          </div>
          <ol className="service-process-list">
            {service.process.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-detail-section service-detail-section-dark">
        <div className="service-detail-container service-outcomes">
          <div>
            <p className="service-detail-eyebrow">What we work towards</p>
            <h2>Useful progress, <span>without false promises.</span></h2>
            <p className="service-detail-copy">
              Results depend on your starting point, customers and plan. We agree on useful signs of progress and review them together.
            </p>
          </div>
          <ul className="service-outcome-list">
            {service.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
          </ul>
        </div>
      </section>

      <section className="service-detail-section">
        <div className="service-detail-container service-faq-layout">
          <div>
            <p className="service-detail-eyebrow">Good to know</p>
            <h2>Questions, <span>answered.</span></h2>
          </div>
          <div className="service-faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-section service-detail-section-dark" aria-labelledby="related-services-heading">
        <div className="service-detail-container">
          <div className="service-detail-heading">
            <p className="service-detail-eyebrow">Related support</p>
            <h2 id="related-services-heading">Explore connected <span>digital services.</span></h2>
          </div>
          <nav aria-label="Related services" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((relatedService) => (
              <Link
                key={relatedService.slug}
                href={`/services/${relatedService.slug}`}
                className="rounded-xl border border-white/10 p-4 text-white transition hover:border-[#E32636] hover:text-[#E32636]"
              >
                <span className="block text-sm font-semibold">{relatedService.title}</span>
                <span className="mt-2 block text-xs text-white/60">Explore service <ArrowUpRight className="ml-1 inline" size={13} aria-hidden="true" /></span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section id="enquiry" className="service-detail-section service-detail-section-dark service-enquiry-section">
        <div className="service-detail-container service-enquiry-grid">
          <div>
            <p className="service-detail-eyebrow">Let&apos;s talk about {service.title}</p>
            <h2>Tell us what you&apos;re <span>working towards.</span></h2>
            <p className="service-detail-copy">
              Share a little about your business. We&apos;ll talk through the next steps and whether this service is a good fit.
            </p>
          </div>
          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <h3>Tell us about your project</h3>
              <p>We usually respond within one business day.</p>
            </div>
            <EnquiryForm initialService={service.title} />
          </div>
        </div>
      </section>
    </div>
  );
}
