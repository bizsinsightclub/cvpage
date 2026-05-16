"use client";
import { motion } from "framer-motion";
import { sectionVariants } from "@/lib/motion";

interface SectionTitleProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ label, title, subtitle }: SectionTitleProps) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className="mb-16"
      style={{ marginBottom: "var(--space-section-title-mb, 64px)" }}
    >
      <p
        className="text-xs tracking-widest uppercase mb-3"
        style={{ color: "var(--color-text-subtle)", fontSize: "0.6875rem", letterSpacing: "0.08em" }}
      >
        {label}
      </p>
      <h2
        className="font-semibold leading-tight"
        style={{
          fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          color: "var(--color-text)",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-3 text-sm"
          style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}
        >
          {subtitle}
        </p>
      )}
      <div
        className="mt-6 h-px w-full"
        style={{ backgroundColor: "var(--color-border)" }}
      />
    </motion.div>
  );
}
