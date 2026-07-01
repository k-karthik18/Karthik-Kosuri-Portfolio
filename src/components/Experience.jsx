import { motion } from "framer-motion";
import { useScrollAnimation, useStaggerAnimation } from "../hooks/useScrollAnimation";
import { experiences } from "../constants/data";

function ExperienceCard({ exp, index }) {
  const { ref, animationProps } = useStaggerAnimation(index);

  const isWeb = exp.role.toLowerCase().includes("sde") || exp.role.toLowerCase().includes("web");
  
  const iconSvg = isWeb ? (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-accent-purple">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ) : (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-accent-purple">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-16.5v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
    </svg>
  );

  return (
    <motion.div ref={ref} {...animationProps} className="glass-card p-8 md:p-10">
      <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-4">
        {/* Timeline dot */}
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center">
          {iconSvg}
        </div>
        <div>
          <h3 className="text-xl font-bold text-text-primary">{exp.role}</h3>
          <p className="text-accent-purple font-semibold text-base">{exp.company}</p>
          <p className="text-text-muted text-sm mt-1">{exp.period}</p>
        </div>
      </div>
      <ul className="space-y-3 ml-0 sm:ml-16 mt-6">
        {exp.highlights.map((h, i) => (
          <li key={i} className="flex items-baseline gap-3 text-text-secondary text-sm md:text-base">
            <span className="w-2 h-2 rounded-full bg-accent-cyan inline-block flex-shrink-0" />
            <span className="flex-1">{h}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Experience() {
  const { ref, animationProps } = useScrollAnimation();

  return (
    <section id="experience" className="relative">
      <div className="section-divider" />
      <div className="section-container">
        <motion.div ref={ref} {...animationProps}>
          <h2
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: "var(--font-family-heading)" }}
          >
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-text-muted mb-8 text-sm uppercase tracking-widest">
            Professional Journey
          </p>
        </motion.div>

        <div className="flex flex-col gap-8 md:gap-12">
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
