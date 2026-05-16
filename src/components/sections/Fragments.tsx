"use client";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cardContainerVariants, cardVariants } from "@/lib/motion";
import { fragments } from "@/content/fragments";

export function Fragments() {
  return (
    <section id="fragments" aria-labelledby="fragments-title">
      <SectionTitle label="§ 04 / About" title="Fragments of me." />
      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="grid grid-cols-1 gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
          gap: "16px",
        }}
      >
        {fragments.map((fragment, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            className="rounded-xl p-6"
            style={{ border: "1px solid var(--color-border)" }}
          >
            {fragment.type === "metric" ? (
              <>
                <p
                  className="font-semibold"
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    color: "var(--color-text)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {fragment.value}
                </p>
                <p
                  className="mt-1"
                  style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", textTransform: "lowercase" }}
                >
                  {fragment.unit}
                </p>
                <p
                  className="mt-3"
                  style={{ fontSize: "0.8125rem", color: "var(--color-text-subtle)", lineHeight: 1.4 }}
                >
                  {fragment.headline}
                </p>
              </>
            ) : (
              <>
                <h3
                  className="font-medium mb-2"
                  style={{
                    fontSize: "1rem",
                    color: "var(--color-text)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {fragment.headline}
                </h3>
                {fragment.body && (
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--color-text-muted)",
                      lineHeight: 1.65,
                    }}
                  >
                    {fragment.body}
                  </p>
                )}
              </>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
