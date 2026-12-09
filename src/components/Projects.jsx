import React, { useRef, useState } from "react";
import {
  // eslint-disable-next-line no-unused-vars
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import {
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaBootstrap,
  FaPhp,
  FaNodeJs,
} from "react-icons/fa";
import {
  FiExternalLink,
  FiChevronLeft,
  FiChevronRight,
  FiBookOpen,
} from "react-icons/fi";
import {
  SiTailwindcss,
  SiMysql,
  SiFramer,
  SiTypescript,
  SiSupabase,
} from "react-icons/si";
import { playClickSound } from "../utils/audio";

<<<<<<< HEAD
import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaBootstrap, FaPhp } from "react-icons/fa";
import { FiExternalLink, FiArrowUpRight } from "react-icons/fi";
import { SiTailwindcss, SiMysql } from "react-icons/si";

import chiyaghar from "../assets/projects/chiyaghar.png";
import trekking  from "../assets/projects/trekking.png";
import driving   from "../assets/projects/travel.png";
import carrental from "../assets/projects/carrental.png";
=======
import chiyaghar from "../assets/projects/chiya.jpg";
import trekking from "../assets/projects/trekking.jpg";
import realtime from "../assets/projects/realtime-complaint.jpg";
import district from "../assets/projects/district-score.jpg";
>>>>>>> d27a4267e197840fb0d6021a7be87f69791dedfc

const TAG_ICONS = {
  HTML: <FaHtml5 className="text-orange-400" />,
  CSS: <FaCss3Alt className="text-blue-400" />,
  JavaScript: <FaJsSquare className="text-amber-400" />,
  React: <FaReact className="text-cyan-400" />,
  "Tailwind CSS": <SiTailwindcss className="text-sky-400" />,
  Bootstrap: <FaBootstrap className="text-purple-400" />,
  PHP: <FaPhp className="text-indigo-400" />,
  MySQL: <SiMysql className="text-blue-300" />,
  "Node.js": <FaNodeJs className="text-green-400" />,
  "Framer Motion": <SiFramer className="text-pink-400" />,
  TypeScript: <SiTypescript className="text-blue-400" />,
  Supabase: <SiSupabase className="text-emerald-400" />,
};

const PROJECTS = [
  {
    id: 1,
    num: "01",
    title: "Real-Time Complaint Hub",
    quip: "Bug reports go here",
    subtitle: "Smart Complaint Management System",
    description:
      "A real-time complaint hub for submitting and tracking issues. Role-based dashboards and live status updates help teams resolve them faster.",
    image: realtime,
    tags: ["React", "Tailwind CSS", "Node.js"],
    liveUrl: "https://realtime-complaint-tracking.netlify.app/",
    githubUrl: "https://github.com/sabin-khatri/realtime-complaint-tracking-hub",
    glow: "225, 60, 60",
  },
  {
    id: 2,
    num: "02",
    title: "Chiya Ghar",
<<<<<<< HEAD
    subtitle: "Premium Tea Experience",
    year: "2024",
    description: "A visually stunning landing page for a Nepali tea café. Featuring smooth parallax effects and a warm, inviting aesthetic that captures the essence of local tea culture.",
=======
    quip: "Freshly brewed UI",
    subtitle: "Modern Tea Café Website",
    description:
      "A responsive tea café website with a warm visual identity and smooth interactions. The menu and story bring its atmosphere online.",
>>>>>>> d27a4267e197840fb0d6021a7be87f69791dedfc
    image: chiyaghar,
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://chiya-adda.vercel.app/",
    githubUrl: "https://github.com/sabin-khatri/ChiyaAdda",
<<<<<<< HEAD
    accent: "amber",
    color: "from-amber-900/40 to-section",
    glow: "rgba(245, 158, 11, 0.25)",
=======
    glow: "217, 149, 60",
>>>>>>> d27a4267e197840fb0d6021a7be87f69791dedfc
  },
  {
    id: 3,
    num: "03",
    title: "Trekking Nepal",
<<<<<<< HEAD
    subtitle: "Adventure Expedition",
    year: "2024",
    description: "An immersive tourism platform designed to showcase the majestic Himalayas. Built with a focus on high-resolution imagery and fluid storytelling transitions.",
    image: trekking,
    tags: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl:   "https://sabintrek.netlify.app/",
    githubUrl: "https://github.com/sabin-khatri/Trekking-Web",
    accent: "emerald",
    color: "from-emerald-900/40 to-section",
    glow: "rgba(52, 211, 153, 0.22)",
  },
  {
    id: 3, num: "03",
    title: "Travel App",
    subtitle: "Modern Travel Agency",
    year: "2025",
    description: "A dynamic SPA built for travel enthusiasts. Features advanced filtering, category exploration, and sleek motion components.",
    image: driving,
    tags: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl:   "https://travel-web-zeta-livid.vercel.app/",
    githubUrl: "https://github.com/sabin-khatri/Travel-web",
    accent: "sky",
    color: "from-blue-900/40 to-section",
    glow: "rgba(56, 189, 248, 0.22)",
  },
  {
    id: 4, num: "04",
    title: "Gadi Rental",
    subtitle: "Automotive Booking",
    year: "2025",
    description: "A full-scale car rental solution with a focus on UX. Includes a sophisticated booking flow and a modern, responsive dashboard-style interface.",
    image: carrental,
    tags: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl:   "https://gadi-rental.netlify.app/",
    githubUrl: "https://github.com/sabin-khatri/Car-Rental",
    accent: "violet",
    color: "from-purple-900/40 to-section",
    glow: "rgba(167, 139, 250, 0.22)",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const ProjectCard = ({ project, index, isMobile }) => {
  const [isFlipped, setIsFlipped] = React.useState(false);

  const jsonData = {
    id: project.id,
    title: project.title,
    subtitle: project.subtitle,
    stack: project.tags,
    repository: project.githubUrl,
    deployment: project.liveUrl,
  };

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      className="group/card w-full sticky mb-16 lg:mb-24"
      style={{ top: isMobile ? `calc(80px + ${index * 24}px)` : `${100 + index * 36}px` }}
    >
      <div
        className={`
          relative w-full rounded-2xl sm:rounded-[2rem] p-[1px] overflow-visible
          transition-shadow duration-500
          group-hover/card:shadow-[0_24px_80px_-20px_var(--project-glow)]
        `}
        style={{ '--project-glow': project.glow }}
      >
        <div
          className="absolute -inset-px rounded-2xl sm:rounded-[2rem] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${project.glow}, transparent 55%, rgba(var(--accent-rgb), 0.35))`,
          }}
        />

        <div
          className={`
            relative w-full bg-gradient-to-br ${project.color}
            border border-white/10 rounded-2xl sm:rounded-[2rem]
            shadow-2xl p-4 sm:p-6 lg:p-10 overflow-hidden
            backdrop-blur-xl transition-transform duration-500 group-hover/card:-translate-y-1
          `}
          style={{ perspective: '1000px' }}
        >
          <div
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[100px] opacity-40 pointer-events-none transition-opacity duration-500 group-hover/card:opacity-70"
            style={{ background: project.glow }}
          />

          <AnimatePresence mode="wait">
            {!isFlipped ? (
              <motion.div
                key="front"
                initial={{ rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: -90, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-center"
              >
                <div className="order-1 lg:order-2 relative">
                  <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 aspect-[16/10] sm:aspect-auto">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full sm:h-auto sm:max-h-[340px] object-cover object-top"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover/card:opacity-80 transition-opacity duration-500" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/50 backdrop-blur-md border border-white/10 text-white">
                        {project.year}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-accent/20 backdrop-blur-md border border-accent/30 text-accent flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        Live
                      </span>
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-300 hover:bg-accent hover:text-black hover:border-accent"
                      aria-label={`Open ${project.title}`}
                    >
                      <FiArrowUpRight />
                    </a>
                  </div>
                </div>

                <div className="order-2 lg:order-1 flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-5">
                    <span className="text-3xl sm:text-5xl font-black text-white/10 tabular-nums">{project.num}</span>
                    <div className="h-px flex-1 max-w-[56px] bg-gradient-to-r from-white/30 to-transparent" />
                    <span className="text-accent font-mono text-[10px] sm:text-sm tracking-[0.2em] uppercase truncate">
                      {project.subtitle}
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); setIsFlipped(true); }}
                      className="ml-auto text-[10px] sm:text-xs font-mono px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-slate-400 hover:text-accent hover:border-accent/40 hover:bg-accent/5 transition-all"
                    >
                      {'{ }'} JSON
                    </button>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-3 sm:mb-5 tracking-tight leading-[1.05]">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-6 max-w-xl">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6 sm:mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-slate-200 flex items-center gap-1.5 backdrop-blur-sm hover:border-accent/30 hover:bg-accent/5 transition-colors"
                      >
                        {TAG_ICONS[tag]} {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 bg-white text-black font-bold rounded-full hover:bg-accent transition-colors duration-300 text-sm sm:text-base shadow-lg shadow-black/20"
                    >
                      Visit Site <FiExternalLink />
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 border border-white/15 bg-white/[0.03] text-white hover:text-accent hover:border-accent/40 hover:bg-accent/5 font-medium transition-all rounded-full text-sm sm:text-base backdrop-blur-sm"
                    >
                      <FaGithub size={20} /> Source Code
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="back"
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full bg-[#1e1e1e]/95 backdrop-blur-3xl p-6 sm:p-10 rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-center min-h-[300px] sm:min-h-[400px]"
              >
                <div className="flex items-center justify-between mb-4 bg-black/40 p-3 rounded-lg border border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-3 text-xs font-mono text-slate-400">project_data.json</span>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setIsFlipped(false); }}
                    className="text-[10px] font-mono px-2 py-1 rounded bg-slate-800 text-slate-400 hover:text-white"
                  >
                    Close
                  </button>
                </div>
                <pre
                  data-lenis-prevent="true"
                  className="text-xs sm:text-sm md:text-base text-green-400 font-mono whitespace-pre-wrap overflow-y-auto custom-scrollbar flex-1 max-h-[320px]"
                >
                  {JSON.stringify(jsonData, null, 4)}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  React.useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section id="projects" className="relative bg-section py-16 sm:py-24 lg:py-36 overflow-visible">
      <div className="absolute inset-0 dot-grid-sm opacity-[0.04] pointer-events-none" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[480px] pointer-events-none blur-[130px] rounded-full"
        style={{ background: 'rgba(var(--accent-rgb), 0.07)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none blur-[120px] rounded-full opacity-60"
        style={{ background: 'rgba(56, 189, 248, 0.05)' }}
      />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-20 lg:mb-28"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm mb-5">
            <span className="text-accent font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.35em]">
              Selected Works
            </span>
            <span className="w-px h-3 bg-white/15" />
            <span className="text-slate-500 font-mono text-[10px] sm:text-xs tabular-nums">
              {String(PROJECTS.length).padStart(2, '0')} projects
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1] text-os-text">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-orange-400 to-amber-300">
              Projects.
            </span>
          </h2>
          <p className="mt-4 sm:mt-6 text-slate-500 font-mono text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Production-ready builds — scroll to stack through each case, or flip to JSON view.
          </p>
        </motion.div>
=======
    quip: "Scroll responsibly",
    subtitle: "Tourism & Adventure Platform",
    description:
      "A travel site showcasing trekking destinations across Nepal. Responsive layouts and subtle motion keep destination details easy to explore.",
    image: trekking,
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://trekking-web-mu69.vercel.app/",
    githubUrl: "https://github.com/sabin-khatri/trekking_web",
    glow: "52, 195, 143",
  },
  {
    id: 4,
    num: "04",
    title: "District Score",
    quip: "Data, but make it scenic",
    subtitle: "Hackathon Data Dashboard",
    description:
      "A collaborative hackathon dashboard for exploring district-level data. Supabase powers its data layer and interactive visualizations.",
    image: district,
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    liveUrl: "https://district-scrore.vercel.app/",
    githubUrl: "https://github.com/sabin-khatri/DistrictScrore",
    glow: "56, 135, 230",
  },
];

const ALL_TAGS = ["All", ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))];

/* ------------------------------------------------------------------ */
/* Filter tabs                                                         */
/* ------------------------------------------------------------------ */
const FilterTabs = ({ active, onChange }) => (
  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8 font-mono text-xs">
    {ALL_TAGS.map((tag) => {
      const isActive = tag === active;
      return (
        <button
          key={tag}
          type="button"
          onClick={() => onChange(tag)}
          aria-pressed={isActive}
          className={`relative px-3 sm:px-4 py-1.5 rounded-full border transition-colors duration-300 ${
            isActive
              ? "text-black border-transparent font-bold"
              : "text-slate-400 border-white/10 hover:text-white hover:border-white/30"
          }`}
        >
          {isActive && (
            <motion.span
              layoutId="activeTabPill"
              className="absolute inset-0 rounded-full bg-accent"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
          <span className="relative z-10">{tag === "All" ? "// all" : tag}</span>
        </button>
      );
    })}
  </div>
);

/* ------------------------------------------------------------------ */
/* Card Body (Editorial Book Plate Layout)                             */
/* ------------------------------------------------------------------ */
const CardBody = ({ project, total }) => (
  <div className="flex flex-col h-full justify-between">
    {/* Page Header Strip */}
    <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3 sm:mb-4 text-[11px] font-mono text-slate-400 select-none">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--os-accent)]" />
        <span className="tracking-wider uppercase text-slate-300">
          PLATE // {project.num} OF {String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden sm:inline text-slate-500 tracking-widest text-[10px]">
          SABIN-OS // ARCHIVE
        </span>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          ACTIVE
        </span>
      </div>
    </div>

    {/* Main Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-4 sm:gap-6 lg:gap-8 items-stretch flex-1 min-h-0">
      {/* Image Preview Window */}
      <div className="relative group min-w-0 flex flex-col justify-center">
        <div className="relative h-44 sm:h-56 lg:h-full lg:min-h-[290px] max-h-[360px] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-black/50">
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30 pointer-events-none" />

          {/* Quip Pill */}
          <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-white/90 backdrop-blur">
            {project.quip}
          </span>

          {/* Watermark Number */}
          <span
            className="absolute bottom-2 right-3 font-mono text-4xl sm:text-6xl font-black tracking-tighter text-white/50 drop-shadow-lg select-none"
            aria-hidden="true"
          >
            {project.num}
          </span>

          {/* Featured Tag */}
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.8)]" />
            Featured work
          </span>
        </div>
      </div>

      {/* Details Column */}
      <div className="flex flex-col justify-between min-w-0 py-1 sm:py-2">
        <div>
          {/* Subtitle */}
          <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
            <span className="h-px w-6 bg-accent/70" />
            <span className="text-accent font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase truncate">
              {project.subtitle}
            </span>
          </div>

          {/* Title */}
          <h3 className="break-words text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-3 tracking-[-0.035em] leading-[1.1]">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-slate-300/80 text-xs sm:text-sm leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-slate-200 flex items-center gap-1.5 backdrop-blur"
              >
                <span className="text-sm leading-none">{TAG_ICONS[tag]}</span>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="relative z-20 pt-3 border-t border-white/10 flex flex-wrap gap-2.5 w-full">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial min-h-10 px-5 py-2.5 bg-white text-black font-bold rounded-full hover:bg-accent active:scale-[0.97] transition-all duration-300 text-xs sm:text-sm shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
          >
            Live Preview <FiExternalLink className="text-sm" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial min-h-10 px-5 py-2.5 border border-white/20 text-white hover:text-accent hover:border-accent/40 font-medium transition-all rounded-full text-xs sm:text-sm active:scale-[0.97]"
          >
            <FaGithub className="text-sm" /> Source Code
          </a>
        </div>
      </div>
    </div>

    {/* Bottom Dog-ear corner fold */}
    <div
      className="absolute bottom-0 right-0 w-7 h-7 pointer-events-none overflow-hidden rounded-br-2xl"
      aria-hidden="true"
    >
      <div className="absolute bottom-0 right-0 w-0 h-0 border-solid border-t-[18px] border-l-[18px] border-b-0 border-r-0 border-t-[#22242e] border-l-transparent shadow-[-2px_-2px_4px_rgba(0,0,0,0.6)]" />
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Individual Book Page with 3D Scroll Physics & Reverse Face          */
/* ------------------------------------------------------------------ */
const BookPage = ({
  project,
  index,
  total,
  scrollYProgress,
  isActive,
  reducedMotion,
}) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const isFirst = index === 0;
  const isLast = index === total - 1;
  const S = total > 1 ? 1 / total : 1;

  // Timeline for this page emerging from underneath the previous page
  const prevStart = isFirst ? 0 : (index - 1 + 0.32) * S;
  const prevEnd = isFirst ? 0 : (index - 1 + 0.92) * S;

  // Timeline for this page flipping away to reveal the next page
  const myStart = isLast ? 1 : (index + 0.32) * S;
  const myMid = isLast ? 1 : (index + 0.64) * S;
  const myEnd = isLast ? 1 : (index + 0.92) * S;

  // Monotonic input array for page flip transforms
  const flipRange = isLast ? [0, 1] : [0, myStart, myMid, myEnd, 1];
  const rotateYRange = isLast || reducedMotion ? [0, 0] : [0, 0, -80, -135, -135];
  const opacityRange = isLast || reducedMotion ? [1, 1] : [1, 1, 1, 0, 0];
  const shadowRange = isLast || reducedMotion ? [0, 0] : [0, 0, 0.82, 0, 0];
  const xRange = isLast || reducedMotion ? [0, 0] : [0, 0, -25, -60, -60];
  const zRange = isLast || reducedMotion ? [0, 0] : [0, 0, 45, -20, -20];

  // Monotonic input array for emerging from underneath
  const emergeRange = isFirst ? [0, 1] : [0, prevStart, prevEnd, 1];
  const scaleRange = isFirst || reducedMotion ? [1, 1] : [0.965, 0.965, 1, 1];
  const dimRange = isFirst || reducedMotion ? [0, 0] : [0.38, 0.38, 0, 0];

  const rotateY = useTransform(scrollYProgress, flipRange, rotateYRange);
  const pageOpacity = useTransform(scrollYProgress, flipRange, opacityRange);
  const frontShadow = useTransform(scrollYProgress, flipRange, shadowRange);
  const pageX = useTransform(scrollYProgress, flipRange, xRange);
  const pageZ = useTransform(scrollYProgress, flipRange, zRange);
  const scale = useTransform(scrollYProgress, emergeRange, scaleRange);
  const dimOverlay = useTransform(scrollYProgress, emergeRange, dimRange);

  const zIndex = (total - index) * 10;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        position: "absolute",
        inset: 0,
        zIndex,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
        rotateY,
        opacity: pageOpacity,
        scale,
        x: pageX,
        z: pageZ,
        pointerEvents: isActive ? "auto" : "none",
        "--mx": "50%",
        "--my": "50%",
        "--glow": project.glow,
      }}
      className="w-full h-full"
    >
      {/* ─── FRONT FACE (Project Presentation) ─────────────────── */}
      <div
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
        className="absolute inset-0 rounded-2xl sm:rounded-[2rem] bg-[#101116] border border-white/[0.12] shadow-[0_24px_70px_rgba(0,0,0,0.65)] p-3.5 sm:p-6 lg:p-7 overflow-y-auto overflow-x-hidden overscroll-contain backdrop-blur-xl"
      >
        {/* Mouse Spotlight Glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-[2rem] opacity-0 hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(420px circle at var(--mx) var(--my), rgba(var(--glow), 0.14), transparent 65%)`,
          }}
        />

        {/* Left Book Spine Crease Shadow */}
        <div
          className="pointer-events-none absolute left-0 inset-y-0 w-8 z-10 bg-gradient-to-r from-black/70 via-black/20 to-transparent"
          aria-hidden="true"
        />

        {/* Content */}
        <CardBody project={project} total={total} />

        {/* Dynamic Shadow Cast When Turning (gives paper thickness & lighting) */}
        <motion.div
          style={{ opacity: frontShadow }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-30"
          aria-hidden="true"
        />

        {/* Dim Overlay when sitting underneath previous page */}
        <motion.div
          style={{ opacity: dimOverlay }}
          className="pointer-events-none absolute inset-0 bg-black/60 z-30"
          aria-hidden="true"
        />
      </div>

      {/* ─── BACK FACE (Seen when page turns past 90 degrees) ─── */}
      <div
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 rounded-2xl sm:rounded-[2rem] bg-[#0c0d12] border border-white/10 p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-2xl select-none"
      >
        {/* Blueprint Paper Grid Pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Flipped spine seam shadow (now on right side) */}
        <div
          className="absolute right-0 inset-y-0 w-10 pointer-events-none bg-gradient-to-l from-black/85 via-black/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] sm:text-xs text-slate-500">
          <span>SPECIFICATION SHEET // REVERSE</span>
          <span>SABIN-OS FOLIO</span>
        </div>

        <div className="relative z-10 my-auto text-center py-6">
          <span className="font-mono text-6xl sm:text-8xl font-black text-white/[0.08] block select-none">
            {project.num}
          </span>
          <h4 className="font-mono text-sm sm:text-base text-accent font-bold tracking-widest uppercase mt-1">
            {project.title}
          </h4>
          <p className="font-mono text-[10px] sm:text-xs text-slate-500 mt-2">
            // TURNED PAGE • ARCHIVED
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-slate-600">
          <span>PLATE {project.num} OF {String(total).padStart(2, "0")}</span>
          <span className="text-accent/60">SABIN KHATRI • 2026</span>
        </div>
      </div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Main Projects Component with Stacked Book Experience                */
/* ------------------------------------------------------------------ */
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(0);
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion() || (typeof window !== "undefined" && window.innerWidth < 1024);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(activeFilter));

  const total = filteredProjects.length;

  // Outer scroll track height: proportional to project count
  const sectionHeight = total <= 1 ? "auto" : `${total * 95 + 15}vh`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track the active page based on scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (total <= 1) {
      if (currentPage !== 0) setCurrentPage(0);
      return;
    }
    const S = 1 / total;
    let active = 0;
    for (let i = 0; i < total; i++) {
      const threshold = (i + 0.6) * S;
      if (latest >= threshold && i < total - 1) {
        active = i + 1;
      }
    }
    if (active !== currentPage) {
      setCurrentPage(active);
    }
  });

  // Smooth scroll to a specific page
  const goToPage = (pageIndex) => {
    if (!containerRef.current || total <= 1) return;
    const targetIndex = Math.max(0, Math.min(total - 1, pageIndex));
    const el = containerRef.current;
    const rect = el.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    let targetProgress;
    if (targetIndex === 0) {
      targetProgress = 0.02;
    } else if (targetIndex === total - 1) {
      targetProgress = 0.98;
    } else {
      targetProgress = (targetIndex + 0.12) / total;
    }

    const targetY = containerTop + targetProgress * totalScrollable;
    if (window.__portfolioLenis) window.__portfolioLenis.scrollTo(targetY, { duration: 0.8 });
    else window.scrollTo({ top: targetY, behavior: "smooth" });
    playClickSound();
  };

  const handleFilterChange = (tag) => {
    setActiveFilter(tag);
    setCurrentPage(0);
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const targetTop = rect.top + window.scrollY - 80;
      if (window.__portfolioLenis) window.__portfolioLenis.scrollTo(Math.max(0, targetTop), { duration: 0.8 });
      else window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
    playClickSound();
  };

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative bg-section overflow-x-clip h-auto lg:h-[var(--projects-height)]"
      style={{ "--projects-height": sectionHeight }}
    >
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Sticky Viewport Container */}
      <div className="lg:sticky lg:top-0 lg:h-[100svh] w-full flex flex-col justify-start lg:justify-between items-center py-8 lg:py-6 px-4 sm:px-6 lg:overflow-hidden">
        {/* ─── Top Header & Filter ─────────────────────────── */}
        <div className="w-full max-w-5xl text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 mb-1.5">
              <FiBookOpen className="text-accent text-xs sm:text-sm" />
              <span className="text-accent font-mono tracking-[0.12em] sm:tracking-[0.25em] text-[10px] sm:text-xs font-bold uppercase text-balance">
                <span className="sm:hidden">Selected Works</span><span className="hidden sm:inline">Interactive Folio // Selected Works</span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] text-os-text mb-3 sm:mb-4">
              Featured{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">
                Projects.
              </span>
            </h2>
          </motion.div>
>>>>>>> d27a4267e197840fb0d6021a7be87f69791dedfc

          <div className="hidden lg:block"><FilterTabs active={activeFilter} onChange={handleFilterChange} /></div>
        </div>

        <div className="lg:hidden w-full max-w-xl min-w-0 mt-2 pb-8">
          <FilterTabs active={activeFilter} onChange={handleFilterChange} />
          <div className="space-y-5">
            {filteredProjects.map((project) => (
              <article key={project.id} className="min-w-0 rounded-2xl border border-white/10 bg-[#101116] shadow-xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-black/60">
                  <img src={project.image} alt={project.title} className="h-full w-full object-contain" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 right-3 font-mono text-5xl font-black text-white/60">{project.num}</span>
                </div>
                <div className="min-w-0 p-4 sm:p-5">
                  <p className="mb-2 break-words font-mono text-[10px] uppercase tracking-[0.12em] leading-relaxed text-accent">{project.subtitle}</p>
                  <h3 className="mb-2 break-words text-2xl font-bold leading-tight text-white">{project.title}</h3>
                  <p className="mb-4 break-words text-sm leading-relaxed text-slate-300">{project.description}</p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-200"><span>{TAG_ICONS[tag]}</span>{tag}</span>)}
                  </div>
                  <div className="flex flex-col min-[380px]:flex-row gap-2 border-t border-white/10 pt-3">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-white px-3 text-xs font-bold text-black">Live Preview <FiExternalLink className="shrink-0" /></a>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-3 text-xs text-white"><FaGithub className="shrink-0" /> Source Code</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ─── The Book Stack ──────────────────────────────── */}
        <div className="hidden lg:flex w-full max-w-5xl relative z-10 flex-1 flex-col justify-center min-h-0 py-1 sm:py-2">
          {/* Outer Book Binder Frame */}
          <div className="relative w-full rounded-2xl sm:rounded-3xl bg-[#090a0d]/90 border border-white/10 p-2 sm:p-3 sm:pl-9 lg:pl-11 shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
            {/* Left Book Spine & Binding Rivets */}
            <div
              className="absolute left-0 top-0 bottom-0 w-7 sm:w-9 lg:w-11 z-40 rounded-l-2xl sm:rounded-l-3xl flex flex-col items-center justify-between py-6 select-none pointer-events-none border-r border-white/15 bg-gradient-to-r from-[#0d0e12] via-[#14151b] to-[#0a0b0e] shadow-[4px_0_15px_rgba(0,0,0,0.6)]"
              aria-hidden="true"
            >
              {[0, 1, 2, 3].map((ring) => (
                <div key={ring} className="relative flex flex-col items-center">
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-br from-white/30 via-slate-400/20 to-black/80 border border-white/20 shadow-inner flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-black/90 shadow-inner" />
                  </div>
                  <div className="w-0.5 h-6 bg-white/15 -my-0.5" />
                </div>
              ))}
              <div className="text-[9px] font-mono tracking-widest text-white/30 -rotate-90 whitespace-nowrap uppercase">
                BINDING // FOLIO
              </div>
            </div>

            {/* Stacked Paper Deck Layers (Thickness of pages beneath) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 -right-3 left-6 -z-30 rounded-2xl sm:rounded-[2rem] border border-white/5 bg-[#07080a] shadow-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1.5 -right-2 left-4 -z-20 rounded-2xl sm:rounded-[2rem] border border-white/[0.08] bg-[#0b0c10] shadow-xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0.5 -right-1 left-2 -z-10 rounded-2xl sm:rounded-[2rem] border border-white/[0.12] bg-[#0f1015]"
            />

            {/* Book Top Toolbar: Chapter Tabs & Page Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 sm:px-4 py-2 mb-2 rounded-xl bg-white/[0.025] border border-white/[0.08]">
              {/* Chapter Tabs */}
              <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none py-0.5">
                {filteredProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => goToPage(idx)}
                    className={`px-2.5 sm:px-3 py-1 rounded-lg font-mono text-[11px] sm:text-xs transition-all whitespace-nowrap flex items-center gap-1.5 ${
                      currentPage === idx
                        ? "bg-accent text-black font-bold shadow-[0_0_12px_rgba(var(--accent-rgb),0.35)]"
                        : "bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/5"
                    }`}
                  >
                    <span>{p.num}</span>
                    <span className="hidden md:inline">{p.title}</span>
                  </button>
                ))}
              </div>

              {/* Page Counter & Controls */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="font-mono text-xs text-slate-300 flex items-center gap-1.5">
                  <span className="text-accent font-bold">
                    PAGE {String(currentPage + 1).padStart(2, "0")}
                  </span>
                  <span className="text-slate-600">/</span>
                  <span className="text-slate-400">
                    {String(total).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 0}
                    aria-label="Previous Page"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.05] border border-white/10 hover:bg-white/15 disabled:opacity-25 disabled:pointer-events-none flex items-center justify-center text-white transition-colors"
                  >
                    <FiChevronLeft className="text-sm sm:text-base" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage >= total - 1}
                    aria-label="Next Page"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.05] border border-white/10 hover:bg-white/15 disabled:opacity-25 disabled:pointer-events-none flex items-center justify-center text-white transition-colors"
                  >
                    <FiChevronRight className="text-sm sm:text-base" />
                  </button>
                </div>
              </div>
            </div>

            {/* ─── The Stack of Pages (3D Perspective Container) ── */}
            <div
              className="relative w-full h-[min(56svh,490px)] min-h-[300px] sm:h-[480px] sm:min-h-0 lg:h-[490px] [perspective:1800px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {filteredProjects.map((project, index) => (
                <BookPage
                  key={`${activeFilter}-${project.id}`}
                  project={project}
                  index={index}
                  total={total}
                  scrollYProgress={scrollYProgress}
                  isActive={currentPage === index}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ─── Bottom Status & Scroll Hint ─────────────────── */}
        <div className="hidden lg:flex w-full max-w-5xl items-center justify-between text-slate-400 font-mono text-[10px] sm:text-xs pt-1 sm:pt-2 border-t border-white/5 relative z-20">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="hidden sm:inline">
              Scroll down to flip pages like a book • or click tabs
            </span>
            <span className="sm:hidden">Scroll to turn pages</span>
          </div>

          {/* Mini Page Progress Dots */}
          <div className="flex items-center gap-1.5">
            {filteredProjects.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToPage(i)}
                aria-label={`Jump to page ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  currentPage === i
                    ? "w-5 h-1.5 bg-accent"
                    : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
