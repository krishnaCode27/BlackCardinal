"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const principles = [
  {
    title: "Founder-led",
    description: "You work directly with the two co-founders.",
  },
  {
    title: "Clear communication",
    description: "Plain updates, no jargon, no surprises.",
  },
  {
    title: "Built around your goals",
    description: "We plan around what your business needs.",
  },
];

export function HowWeWorkSection() {
  return (
    <section className="how-work-section" aria-labelledby="how-we-work-heading">
      <div className="how-work-grid-glow" aria-hidden="true" />
      <div className="how-work-inner">
        <motion.div
          className="how-work-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="section-label-wrap">
            <span className="section-label-bar" aria-hidden="true" />
            <span className="section-label">HOW WE WORK</span>
          </div>
          <h2 id="how-we-work-heading" className="how-work-title">
            How <span>we work.</span>
          </h2>
          <p className="how-work-intro">
            A simple, direct partnership built around clarity, momentum and the
            goals that matter to your business.
          </p>
        </motion.div>

        <div className="how-work-cards">
          {principles.map((principle, index) => (
            <motion.article
              className="how-work-card"
              key={principle.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.65, delay: index * 0.12, ease: EASE }}
            >
              <div className="how-work-card-topline">
                <span className="how-work-number">0{index + 1}</span>
                <span className="how-work-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="how-work-card-line" aria-hidden="true" />
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
