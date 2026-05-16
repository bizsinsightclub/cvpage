"use client";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { sectionVariants } from "@/lib/motion";
import { experiences } from "@/content/experience";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <SectionTitle label="§ 05 / Experience" title="Experience." />
      <div className="flex flex-col gap-0">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            className="py-10"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_2fr]">
              <div>
                <p
                  className="font-medium"
                  style={{ fontSize: "1.125rem", color: "var(--color-text)", letterSpacing: "-0.01em" }}
                >
                  {exp.company}
                </p>
                <p
                  className="mt-1"
                  style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", letterSpacing: "0.02em" }}
                >
                  {exp.period}
                </p>
              </div>
              <div>
                <p
                  className="font-medium mb-3"
                  style={{ fontSize: "0.875rem", color: "var(--color-text)" }}
                >
                  {exp.role}
                </p>
                <ul className="flex flex-col gap-2">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--color-text-muted)",
                        lineHeight: 1.65,
                        paddingLeft: "1rem",
                        position: "relative",
                      }}
                    >
                      <span style={{ position: "absolute", left: 0, color: "var(--color-text-subtle)" }}>·</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
