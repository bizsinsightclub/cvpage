"use client";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { cardContainerVariants } from "@/lib/motion";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <SectionTitle
        label="§ 02 / Projects"
        title="Selected works."
      />
      <motion.div
        variants={cardContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="grid grid-cols-1 gap-6"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 520px), 1fr))",
          gap: "24px",
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </motion.div>
    </section>
  );
}
