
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

const TAG_ICONS = {
  HTML:          <FaHtml5     className="text-orange-400" />,
  CSS:           <FaCss3Alt   className="text-blue-400"   />,
  JavaScript:    <FaJsSquare  className="text-amber-400"  />,
  React:         <FaReact     className="text-cyan-400"   />,
  "Tailwind CSS":<SiTailwindcss className="text-sky-400"  />,
  Bootstrap:     <FaBootstrap className="text-purple-400" />,
  PHP:           <FaPhp       className="text-indigo-400" />,
  MySQL:         <SiMysql     className="text-blue-300"   />,
};

const PROJECTS = [
  {
    id: 1, num: "01",
    title: "Chiya Ghar",
    subtitle: "Premium Tea Experience",
    year: "2024",
    description: "A visually stunning landing page for a Nepali tea café. Featuring smooth parallax effects and a warm, inviting aesthetic that captures the essence of local tea culture.",
    image: chiyaghar,
    tags: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl:   "https://bespoke-twilight-0dc185.netlify.app/",
    githubUrl: "https://github.com/sabin-khatri/ChiyaAdda",
    accent: "amber",
    color: "from-amber-900/40 to-section",
    glow: "rgba(245, 158, 11, 0.25)",
  },
  {
    id: 2, num: "02",
    title: "Trekking Nepal",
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

        <div className="relative pb-8 sm:pb-16">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
