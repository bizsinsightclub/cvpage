"use client";
import { useState, useEffect } from "react";
import { profile } from "@/content/profile";

const navLinks = [
  { href: "#projects", label: "Work" },
  { href: "#writing", label: "Writing" },
  { href: "#experience", label: "About" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        borderBottom: scrolled ? "1px solid var(--color-border)" : "1px solid transparent",
        backgroundColor: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div
        className="flex items-center justify-between py-4 mx-auto"
        style={{
          maxWidth: "var(--container-max, 1280px)",
          padding: "16px clamp(20px, 5vw, 64px)",
        }}
      >
        <a
          href="#hero"
          className="font-semibold"
          style={{
            fontSize: "0.875rem",
            color: "var(--color-text)",
            letterSpacing: "-0.01em",
          }}
        >
          {profile.nameEn}
        </a>
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-6 list-none p-0 m-0">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--color-text-muted)",
                    transition: "color 0.2s",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = "var(--color-text)"; }}
                  onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = "var(--color-text-muted)"; }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
