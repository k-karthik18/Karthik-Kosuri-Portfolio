import { motion } from "framer-motion";
import { useScrollAnimation, useStaggerAnimation } from "../hooks/useScrollAnimation";
import { projects } from "../constants/data";

function ProjectCard({ project, index }) {
  const { ref, animationProps } = useStaggerAnimation(index);

  return (
    <motion.div ref={ref} {...animationProps} className="glass-card p-8 flex flex-col justify-between min-h-[350px]">
      {/* Header */}
      <div className="mb-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-accent-blue">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-text-primary">{project.title}</h3>
              <span className="text-accent-cyan text-xs font-semibold uppercase tracking-wider">
                {project.subtitle}
              </span>
            </div>
          </div>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 text-text-secondary hover:text-accent-blue transition-colors" title="View Project">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          )}
        </div>
        <p className="text-text-secondary text-sm md:text-base leading-relaxed mt-4">{project.description}</p>
      </div>

      {/* Highlights */}
      <ul className="space-y-2.5 mb-6 flex-grow">
        {project.highlights.map((h, i) => (
          <li key={i} className="flex items-baseline gap-3 text-text-secondary text-sm md:text-base">
            <span className="w-2 h-2 rounded-full bg-accent-purple inline-block flex-shrink-0" />
            <span className="flex-1">{h}</span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-glass-border">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, animationProps } = useScrollAnimation();

  return (
    <section id="projects" className="relative">
      <div className="section-divider" />
      <div className="section-container">
        <motion.div ref={ref} {...animationProps}>
          <h2
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: "var(--font-family-heading)" }}
          >
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-text-muted mb-8 text-sm uppercase tracking-widest">
            Things I've Built
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
