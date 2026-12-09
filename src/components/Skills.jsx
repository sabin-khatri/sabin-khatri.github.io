import React from "react";
import { motion } from "framer-motion";

const GROUPS = [
  { name: "Frontend", items: ["React", "Next.js", "JavaScript", "TypeScript"] },
  { name: "Styling & UI", items: ["HTML", "CSS", "Tailwind CSS", "Responsive Design"] },
  { name: "Backend & Data", items: ["Node.js", "Express", "MongoDB", "MySQL"] },
  { name: "Tools", items: ["Git", "GitHub", "Figma", "Vite"] },
];

const Skills = () => (
  <section id="skills" className="relative bg-section py-20 sm:py-24 lg:py-28 overflow-hidden">
    <div className="absolute inset-0 dot-grid-sm opacity-[0.04] pointer-events-none" />
    <div className="relative z-10 container mx-auto max-w-6xl px-5 sm:px-8">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-2xl mb-10 sm:mb-14"
      >
        <p className="text-accent font-mono tracking-[0.2em] text-xs font-bold uppercase mb-3">What I work with</p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-os-text tracking-tight">
          Tech <span className="text-accent">Stack</span>
        </h2>
        <p className="text-os-muted mt-4 text-sm sm:text-base leading-relaxed">
          The tools I use to build responsive interfaces and full-stack web projects.
        </p>
      </motion.header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {GROUPS.map((group, index) => (
          <motion.article
            key={group.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: index * 0.08, duration: 0.45 }}
            className="rounded-2xl border p-5 sm:p-6 min-h-48"
            style={{ borderColor: "var(--os-border)", background: "color-mix(in srgb, var(--os-card) 60%, transparent)" }}
          >
            <h3 className="text-sm font-bold uppercase tracking-widest text-os-muted mb-5">{group.name}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-lg px-3 py-2 text-sm font-medium text-os-text border border-white/10 bg-white/[0.03]">
                  {item}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
