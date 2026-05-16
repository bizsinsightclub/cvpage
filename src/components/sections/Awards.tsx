"use client";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cardContainerVariants, cardVariants } from "@/lib/motion";
import { awards } from "@/content/awards";

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-title">
      <SectionTitle label="§ 07 / Recognition" title="Awards & features." />
      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="flex flex-col gap-0"
      >
        {awards.map((award, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            className="flex flex-col gap-1 py-6"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <p
                  className="font-medium"
                  style={{ fontSize: "1rem", color: "var(--color-text)", letterSpacing: "-0.01em" }}
                >
                  {award.name}
                  <span
                    className="ml-2"
                    style={{ fontSize: "0.8125rem", color: "var(--color-text-subtle)", fontWeight: 400 }}
                  >
                    {award.year}
                  </span>
                </p>
                <p
                  style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}
                >
                  {award.category}
                </p>
              </div>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--color-text-subtle)",
                  letterSpacing: "0.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {award.issuer}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
