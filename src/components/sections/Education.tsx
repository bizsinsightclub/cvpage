"use client";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cardContainerVariants, cardVariants } from "@/lib/motion";
import { educations } from "@/content/education";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title">
      <SectionTitle label="§ 06 / Education" title="Education." />
      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="flex flex-col gap-0"
      >
        {educations.map((edu, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            className="flex flex-col gap-1 py-6"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p
                  className="font-medium"
                  style={{ fontSize: "1rem", color: "var(--color-text)", letterSpacing: "-0.01em" }}
                >
                  {edu.school}
                </p>
                <p
                  className="mt-1"
                  style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}
                >
                  {edu.degree}
                </p>
              </div>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--color-text-subtle)",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                {edu.period}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
