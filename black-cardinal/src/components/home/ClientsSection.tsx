"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Handshake, Instagram, MessageCircleMore, Target, X } from "lucide-react";
import { useState } from "react";
import { clients, type Client } from "@/data/clients";

const EASE = [0.22, 1, 0.36, 1] as const;

function ClientCard({ client, index, onSelect }: { client: Client; index: number; onSelect: (client: Client) => void }) {
  return (
    <motion.article
      className={`client-card${client.featured ? " client-card--featured" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${client.name}`}
      onClick={() => onSelect(client)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(client);
        }
      }}
      style={{ "--client-accent": client.accent } as React.CSSProperties}
      initial={{ opacity: 0, y: 34, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: EASE }}
    >
      <div className="client-card-topline">
        <span>CLIENT / 0{index + 1}</span>
        <span className="client-card-dot" aria-hidden="true" />
      </div>

      <div className={`client-logo-stage ${client.stageClass}`}>
        <div className="client-logo-halo" aria-hidden="true" />
        <Image
          src={client.image}
          alt={`${client.name} logo`}
          fill
          sizes="(max-width: 640px) 84vw, (max-width: 1000px) 42vw, 250px"
          className={client.imageClass}
        />
      </div>

      <div className="client-card-footer">
        <div>
          <h3>{client.name}</h3>
          {client.instagram && (
            <a
              className="client-instagram"
              href={`https://www.instagram.com/${client.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`Visit ${client.name} on Instagram`}
            >
              <Instagram size={12} strokeWidth={2} aria-hidden="true" />
              <span>@{client.instagram}</span>
            </a>
          )}
        </div>
        <span className="client-card-tag">{client.featured ? "HIGHLIGHTED" : "PARTNER"}</span>
      </div>
    </motion.article>
  );
}

export function ClientsSection() {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section className="clients-section" id="clients" aria-labelledby="clients-heading">
      <div className="clients-ambient clients-ambient--one" aria-hidden="true" />
      <div className="clients-ambient clients-ambient--two" aria-hidden="true" />

      <div className="clients-inner">
        <motion.div
          className="clients-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <div className="section-label-wrap">
            <span className="section-label-bar" aria-hidden="true" />
            <span className="section-label">TRUSTED BY LOCAL BUSINESSES</span>
          </div>
          <h2 id="clients-heading" className="clients-title">
            Real Brands. Real <span className="text-accent-red">Partnerships.</span>
          </h2>
          <p className="clients-subtitle">
            From food and fashion to retail and lifestyle, we work alongside
            businesses that are building something people can trust.
          </p>
          <div className="clients-count">{String(clients.length).padStart(2, "0")} CLIENT PARTNERS &nbsp;•&nbsp; MORE TO COME</div>
        </motion.div>

        <div className="clients-grid">
          {clients.map((client, index) => (
            <ClientCard key={client.name} client={client} index={index} onSelect={setSelectedClient} />
          ))}
        </div>

        <div className="clients-mobile-marquee" aria-label="Client partners">
          <div className="clients-marquee-track">
            {clients.map((client, index) => (
              <ClientCard key={`mobile-${client.name}`} client={client} index={index} onSelect={setSelectedClient} />
            ))}
            <div className="clients-marquee-copy" aria-hidden="true">
              {clients.map((client, index) => (
                <ClientCard key={`mobile-copy-${client.name}`} client={client} index={index} onSelect={setSelectedClient} />
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="clients-trust-strip"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
        >
          <div className="clients-trust-heading">
            <span>THE BLACK CARDINAL STANDARD</span>
            <p>Every partnership starts with clarity.</p>
          </div>
          <div className="clients-trust-points">
            <div className="clients-trust-point">
              <Handshake size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Founder-led partnership</span>
            </div>
            <div className="clients-trust-point">
              <MessageCircleMore size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Clear communication</span>
            </div>
            <div className="clients-trust-point">
              <Target size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Built around your goals</span>
            </div>
          </div>
        </motion.div>

        {selectedClient && (
          <motion.div
            className="client-detail-overlay"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedClient(null)}
          >
            <motion.div
              className="client-detail-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="client-detail-heading"
              initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="client-detail-close"
                aria-label="Close client details"
                onClick={() => setSelectedClient(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className={`client-detail-logo ${selectedClient.stageClass}`}>
                <Image
                  src={selectedClient.image}
                  alt={`${selectedClient.name} logo`}
                  fill
                  sizes="(max-width: 640px) 84vw, 260px"
                  className={selectedClient.imageClass}
                />
              </div>

              <div className="client-detail-content">
                <span className="client-detail-eyebrow">CLIENT PROFILE</span>
                <h2 id="client-detail-heading">{selectedClient.name}</h2>

                {selectedClient.instagram && (
                  <a
                    className="client-detail-instagram"
                    href={`https://www.instagram.com/${selectedClient.instagram}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={14} aria-hidden="true" /> @{selectedClient.instagram}
                  </a>
                )}

                {selectedClient.rating && (
                  <div className="client-detail-rating" aria-label={`${selectedClient.rating} out of 5 stars`}>
                    <span>★★★★★</span>
                    <strong>{selectedClient.rating.toFixed(1)} / 5</strong>
                  </div>
                )}

                {selectedClient.services && (
                  <div className="client-detail-services">
                    <span>SERVICES USED</span>
                    <div>
                      {selectedClient.services.map((service) => <b key={service}>{service}</b>)}
                    </div>
                  </div>
                )}

                {selectedClient.testimonialDraft ? (
                  <blockquote className="client-detail-quote">
                    <span>TESTIMONIAL DRAFT</span>
                    “{selectedClient.testimonialDraft}”
                    <small>Pending client approval before publishing as a final review.</small>
                  </blockquote>
                ) : (
                  <p className="client-detail-pending">Detailed services and testimonial will be added soon.</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
