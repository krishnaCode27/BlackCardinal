"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Handshake, MessageCircleMore, Target } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const clients = [
  {
    name: "Mast Paratha",
    image: "/images/clients/mast-paratha.jpg",
    accent: "#e8b23e",
    imageClass: "client-logo-image client-logo-image--mast",
    stageClass: "",
  },
  {
    name: "Jai Ambe Fashion World",
    image: "/images/clients/jai-ambe-fashion-world.png",
    accent: "#f5c542",
    imageClass: "client-logo-image client-logo-image--jai",
    stageClass: "",
  },
  {
    name: "Rajwade Hind",
    image: "/images/clients/rajwade-hind.png",
    accent: "#d7a63b",
    imageClass: "client-logo-image client-logo-image--rajwade",
    stageClass: "",
  },
  {
    name: "Nanhe Kadam Morena",
    image: "/images/clients/nanhe-kadam-morena.png",
    accent: "#ef5b69",
    imageClass: "client-logo-image client-logo-image--nanhe",
    stageClass: "",
  },
  {
    name: "Shri Banke Bihari Fast Food",
    image: "/images/clients/shri-banke-bihari-fast-food.png",
    accent: "#e99a54",
    imageClass: "client-logo-image client-logo-image--banke",
    stageClass: "client-logo-stage--light",
  },
];

type Client = (typeof clients)[number];

function ClientCard({ client, index }: { client: Client; index: number }) {
  return (
    <motion.article
      className="client-card"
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
        <h3>{client.name}</h3>
        <span className="client-card-tag">PARTNER</span>
      </div>
    </motion.article>
  );
}

export function ClientsSection() {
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
          <div className="clients-count">05 CLIENT PARTNERS &nbsp;•&nbsp; MORE TO COME</div>
        </motion.div>

        <div className="clients-grid">
          {clients.map((client, index) => (
            <ClientCard key={client.name} client={client} index={index} />
          ))}
        </div>

        <div className="clients-mobile-marquee" aria-label="Client partners">
          <div className="clients-marquee-track">
            {clients.map((client, index) => (
              <ClientCard key={`mobile-${client.name}`} client={client} index={index} />
            ))}
            <div className="clients-marquee-copy" aria-hidden="true">
              {clients.map((client, index) => (
                <ClientCard key={`mobile-copy-${client.name}`} client={client} index={index} />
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
      </div>
    </section>
  );
}
