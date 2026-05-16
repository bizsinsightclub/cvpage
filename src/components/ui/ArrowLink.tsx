"use client";
import { useState } from "react";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function ArrowLink({ href, children, className = "" }: ArrowLinkProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 transition-all duration-200 ${className}`}
      style={{
        textDecorationLine: hovered ? "underline" : "none",
        textUnderlineOffset: "4px",
        color: "var(--color-text-muted)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      <span
        className="transition-transform duration-300"
        style={{
          display: "inline-block",
          transform: hovered ? "translate(3px, -3px)" : "translate(0, 0)",
          color: hovered ? "var(--color-accent)" : "currentColor",
        }}
        aria-hidden="true"
      >
        ↗
      </span>
    </a>
  );
}
