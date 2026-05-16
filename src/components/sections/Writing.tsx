"use client";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cardContainerVariants, cardVariants } from "@/lib/motion";
import { writingPosts } from "@/content/writing";

export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title">
      <SectionTitle label="§ 03 / Writing" title="Writing." />
      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="grid grid-cols-1 gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
          gap: "16px",
        }}
      >
        {writingPosts.map((post, i) => (
          <motion.a
            key={i}
            variants={cardVariants}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl p-6 group"
            style={{
              border: "1px solid var(--color-border)",
              transition: "border-color 0.2s, background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border-strong)";
              e.currentTarget.style.backgroundColor = "var(--color-bg-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <span
                style={{
                  fontSize: "0.6875rem",
                  color: "var(--color-text-subtle)",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                {post.platform} · {post.date}
              </span>
              <span
                style={{ color: "var(--color-text-subtle)", fontSize: "0.875rem" }}
                aria-hidden="true"
              >
                ↗
              </span>
            </div>
            <h3
              className="font-medium mb-2"
              style={{
                fontSize: "1rem",
                color: "var(--color-text)",
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
              }}
            >
              {post.title}
            </h3>
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
              }}
            >
              {post.description}
            </p>
          </motion.a>
        ))}

        {/* More 카드 */}
        <motion.a
          variants={cardVariants}
          href="https://notion.so"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl p-6"
          style={{
            border: "1px solid var(--color-border)",
            transition: "border-color 0.2s, background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--color-border-strong)";
            e.currentTarget.style.backgroundColor = "var(--color-bg-hover)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--color-border)";
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <span
            style={{
              fontSize: "0.875rem",
              color: "var(--color-text-muted)",
            }}
          >
            More on BIC Notion
          </span>
          <span
            style={{ color: "var(--color-text-subtle)", fontSize: "0.875rem" }}
            aria-hidden="true"
          >
            →
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
