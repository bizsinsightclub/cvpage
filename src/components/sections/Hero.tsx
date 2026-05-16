"use client";
import { motion } from "framer-motion";
import { ease, duration } from "@/lib/motion";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { profile } from "@/content/profile";

export function Hero() {
  const buildDate = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center"
      style={{ padding: "clamp(80px, 12vh, 140px) 0" }}
      aria-label="소개"
    >
      {/* 우상단 메타 */}
      <div
        className="absolute top-8 right-0 text-right"
        style={{ fontSize: "0.6875rem", color: "var(--color-text-subtle)", letterSpacing: "0.05em" }}
      >
        <p>{profile.location}</p>
        <p className="mt-1">{buildDate}</p>
      </div>

      {/* 메인 헤딩 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.slow, ease }}
        style={{ maxWidth: "900px" }}
      >
        <h1
          className="font-bold leading-none"
          style={{
            fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            color: "var(--color-text)",
          }}
        >
          Hi there,
          <br />
          I am Minseok.
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.base, ease, delay: 0.25 }}
          className="mt-8 flex flex-col gap-2"
        >
          <p
            style={{
              fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
            }}
          >
            {profile.tagline}
          </p>
          <ArrowLink href={profile.currentCompanyUrl} className="text-base">
            <span style={{ color: "var(--color-text-muted)" }}>
              Currently, {profile.currentRole}
            </span>
          </ArrowLink>
        </motion.div>
      </motion.div>
    </section>
  );
}
