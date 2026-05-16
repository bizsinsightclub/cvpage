import { ArrowLink } from "@/components/ui/ArrowLink";
import { profile } from "@/content/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const lastUpdated = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).replace(/\. /g, ".").replace(".", "");

  return (
    <footer
      style={{
        borderTop: "1px solid var(--color-border)",
        paddingTop: "48px",
        paddingBottom: "48px",
        marginTop: "var(--space-section-y, 160px)",
      }}
    >
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        {/* 좌측 */}
        <div>
          <p
            className="font-medium mb-1"
            style={{ fontSize: "0.875rem", color: "var(--color-text)", letterSpacing: "-0.01em" }}
          >
            {profile.nameEn}
          </p>
          <p
            style={{ fontSize: "0.875rem", color: "var(--color-text-muted)", lineHeight: 1.5 }}
          >
            Brand strategy, content, and systems
            <br />
            by Minseok Kim.
          </p>
        </div>

        {/* 우측 링크 */}
        <div className="flex flex-col gap-2">
          <ArrowLink href={profile.linkedin} className="text-sm">LinkedIn</ArrowLink>
          <ArrowLink href={profile.notion} className="text-sm">BIC Notion</ArrowLink>
          <ArrowLink href={`mailto:${profile.email}`} className="text-sm">Email</ArrowLink>
        </div>
      </div>

      {/* 하단 메타 */}
      <div
        className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mt-12 pt-6"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        <p style={{ fontSize: "0.6875rem", color: "var(--color-text-subtle)" }}>
          v1.0 — {currentYear}
        </p>
        <p style={{ fontSize: "0.6875rem", color: "var(--color-text-subtle)" }}>
          Last updated · {lastUpdated}
        </p>
        <p style={{ fontSize: "0.6875rem", color: "var(--color-text-subtle)" }}>
          Built with Next.js, Tailwind, Framer Motion.
        </p>
      </div>
    </footer>
  );
}
