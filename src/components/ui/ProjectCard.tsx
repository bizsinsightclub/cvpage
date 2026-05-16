"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { cardVariants } from "@/lib/motion";
import { asset } from "@/lib/asset";
import type { Project } from "@/content/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      variants={cardVariants}
      className="rounded-xl overflow-hidden cursor-default"
      style={{
        border: `1px solid ${hovered ? "var(--color-border-strong)" : "var(--color-border)"}`,
        backgroundColor: hovered ? "var(--color-bg-hover)" : "transparent",
        transition: "border-color 0.2s, background-color 0.2s",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 썸네일 영역 */}
      <div
        className="w-full"
        style={{
          aspectRatio: "16/10",
          backgroundColor: "var(--color-bg-elevated)",
          overflow: "hidden",
        }}
      >
        {project.thumbnail && !imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(project.thumbnail)}
            alt={project.titleKo}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="w-full h-full flex items-end p-6"
            style={{ backgroundColor: "var(--color-bg-elevated)" }}
          >
            <span
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 600,
                color: "var(--color-text-subtle)",
                letterSpacing: "-0.03em",
              }}
            >
              {project.index}
            </span>
          </div>
        )}
      </div>

      {/* 카드 본문 */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <span
            style={{
              fontSize: "0.8125rem",
              color: "var(--color-text-subtle)",
              letterSpacing: "0.02em",
            }}
          >
            {project.index} · {project.period}
          </span>
          <span
            className="transition-transform duration-300"
            style={{
              display: "inline-block",
              transform: hovered ? "translate(4px, -4px)" : "translate(0,0)",
              color: hovered ? "var(--color-accent)" : "var(--color-text-subtle)",
              fontSize: "1rem",
            }}
            aria-hidden="true"
          >
            ↗
          </span>
        </div>

        <h3
          className="font-semibold mb-2"
          style={{
            fontSize: "clamp(1.125rem, 2vw, 1.5rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            color: "var(--color-text)",
          }}
        >
          {project.titleEn}
        </h3>

        <p
          style={{
            fontSize: "0.875rem",
            lineHeight: 1.6,
            color: "var(--color-text-muted)",
          }}
        >
          {project.description}
        </p>

        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: "0.6875rem",
                  letterSpacing: "0.04em",
                  color: "var(--color-text-subtle)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "4px",
                  padding: "2px 8px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
