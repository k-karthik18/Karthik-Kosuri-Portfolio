import { motion } from "framer-motion";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { personalInfo } from "../constants/data";

export default function About() {
  const { ref, animationProps } = useScrollAnimation();

  return (
    <section id="about" className="relative">
      <div className="section-divider" />
      <div className="section-container">
        <motion.div ref={ref} {...animationProps}>
          <h2
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: "var(--font-family-heading)" }}
          >
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-text-muted mb-8 text-sm uppercase tracking-widest">
            Background & Education
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch mt-6">
          <motion.div
            ref={ref}
            {...animationProps}
            className="glass-card p-8 md:p-10 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-5 text-text-primary">
              Who I Am
            </h3>
            <p className="text-text-secondary leading-relaxed text-base">
              I'm <span className="text-accent-cyan font-semibold">{personalInfo.name}</span>,
              an AI/ML undergraduate passionate about building intelligent systems that solve
              real-world problems. I combine deep knowledge in machine learning, deep learning,
              and Natural Language Processing (NLP) with hands-on software development experience.
            </p>
            <p className="text-text-secondary leading-relaxed text-base mt-4">
              With a strong foundation in both AI research and production-grade applications,
              I bridge the gap between complex algorithms and scalable solutions — from ensemble
              speech recognition systems to full-stack role-based web platforms.
            </p>
          </motion.div>

          <div className="flex flex-col gap-6 justify-between">
            <motion.div
              {...animationProps}
              transition={{ ...animationProps.transition, delay: 0.15 }}
              className="glass-card p-8 flex-1 flex flex-col justify-center"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-accent-purple">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-text-primary">{personalInfo.university.name}</h4>
                  <p className="text-text-muted text-sm">{personalInfo.university.period}</p>
                </div>
              </div>
              <p className="text-text-secondary text-sm md:text-base">
                B.Tech in Computer Science · CGPA: <span className="text-accent-cyan font-bold">{personalInfo.university.cgpa}</span>
              </p>
            </motion.div>

            <motion.div
              {...animationProps}
              transition={{ ...animationProps.transition, delay: 0.3 }}
              className="glass-card p-8 flex-1 flex flex-col justify-center"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-accent-blue">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-text-primary">{personalInfo.intermediate.name}</h4>
                  <p className="text-text-muted text-sm">{personalInfo.intermediate.period}</p>
                </div>
              </div>
              <p className="text-text-secondary text-sm md:text-base">
                Intermediate · Score: <span className="text-accent-cyan font-bold">{personalInfo.intermediate.score}</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
