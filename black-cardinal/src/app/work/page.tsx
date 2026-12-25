import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WorkGallery } from "@/components/work/WorkGallery";
import { workItems } from "@/data/work";
import { clients } from "@/data/clients";
import styles from "./work-page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Our Work | Black Cardinal Digital Marketing Agency in Morena" },
  description: "Explore Black Cardinal projects, digital work, and products from Morena, Madhya Pradesh.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[#08090B] px-5 pb-20 pt-32 text-white sm:px-8 sm:pt-36 lg:px-12">
      <div className="mx-auto max-w-[1300px]">
        <section aria-labelledby="work-heading" className="mb-10 sm:mb-14">
          <div className="section-label-wrap mb-4">
            <span className="section-label-bar" aria-hidden="true" />
            <span className="section-label">OUR WORK</span>
          </div>
          <h1 id="work-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Brands we help move forward.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A5A5A5] sm:text-base">
            A closer look at the local businesses we partner with, plus selected
            digital work as our case studies go live.
          </p>
        </section>

        <section className={styles.clientSection} aria-labelledby="client-partners-heading">
          <div className={styles.clientHeader}>
            <span className={styles.eyebrow}>CLIENT PARTNERSHIPS / {String(clients.length).padStart(2, "0")}</span>
            <h2 id="client-partners-heading" className={styles.clientHeading}>
              Real brands. Real <span>partnerships.</span>
            </h2>
            <p className={styles.clientIntro}>
              We work closely with ambitious local businesses to build a more
              visible, consistent and trusted digital presence.
            </p>
          </div>

          <div className={styles.clientGrid}>
            {clients.map((client, index) => (
              <article className={`${styles.clientCard}${client.featured ? ` ${styles.featuredClient}` : ""}`} key={client.name}>
                <div className={`${styles.logoStage} ${client.stageClass === "client-logo-stage--light" ? styles.logoStageLight : ""}`}>
                  <Image
                    src={client.image}
                    alt={`${client.name} logo`}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1100px) 42vw, 220px"
                    className={`${styles.logo} ${client.imageClass}`}
                  />
                </div>
                <div className={styles.cardMeta}>
                  <span className={styles.cardIndex}>CLIENT / 0{index + 1}</span>
                  <h3>{client.name}</h3>
                  {client.featured && <span className={styles.featuredLabel}>HIGHLIGHTED CLIENT</span>}
                  {client.instagram && (
                    <a
                      className={styles.instagramLink}
                      href={`https://www.instagram.com/${client.instagram}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @{client.instagram}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className={styles.feedbackGrid}>
            {clients.filter((client) => client.testimonialDraft && client.rating && client.services).map((client) => (
              <article className={styles.feedbackCard} key={`${client.name}-feedback`}>
                <div className={styles.feedbackTopline}>
                  <span>CLIENT FEEDBACK DRAFT</span>
                  <span className={styles.rating}><b>★★★★★</b> {client.rating?.toFixed(1)} / 5</span>
                </div>
                <h3>{client.name}</h3>
                <p className={styles.feedbackText}>“{client.testimonialDraft}”</p>
                <span className={styles.servicesLabel}>SERVICES USED</span>
                <div className={styles.serviceTags}>
                  {client.services?.map((service) => <span key={service}>{service}</span>)}
                </div>
                <small>Draft — confirm with the client before publishing as a final review.</small>
              </article>
            ))}
          </div>
        </section>

        <div className={styles.caseStudyHeading}>
          <span>CASE STUDIES</span>
          <h2>Selected digital work</h2>
        </div>

        <WorkGallery workItems={workItems} />

        <section aria-label="Contact Black Cardinal" className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Want results like these? Let&apos;s talk.</h2>
          <Link href="/contact#contact-form" className="btn-primary rounded-lg no-underline">
            Let&apos;s talk
          </Link>
        </section>
      </div>
    </div>
  );
}
