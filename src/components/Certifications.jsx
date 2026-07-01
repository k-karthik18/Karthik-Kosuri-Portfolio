import { motion } from "framer-motion";
import { useScrollAnimation, useStaggerAnimation } from "../hooks/useScrollAnimation";
import { certifications, publications } from "../constants/data";

function PaperCard({ paper, index }) {
  const { ref, animationProps } = useStaggerAnimation(index);

  return (
    <motion.div ref={ref} {...animationProps} className="glass-card p-8 flex items-start gap-5">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center">
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-accent-purple">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      </div>
      <div>
        <h3 className="text-lg font-bold text-text-primary leading-snug">{paper.title}</h3>
        <p className="text-text-muted text-sm mt-1.5">{paper.role}</p>
        <p className="text-text-secondary text-sm mt-3 leading-relaxed">{paper.description}</p>
        {paper.link && (
          <div className="mt-4">
            <a href={paper.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-blue hover:text-accent-cyan transition-colors">
              Read Paper
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function CertCard({ cert, index }) {
  const { ref, animationProps } = useStaggerAnimation(index);

  return (
    <motion.div ref={ref} {...animationProps} className="glass-card p-8 flex items-start gap-5">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-accent-cyan">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      </div>
      <div>
        <h3 className="text-lg font-bold text-text-primary leading-snug">{cert.title}</h3>
        <p className="text-text-muted text-sm mt-1.5">{cert.issuer}</p>
        <div className="flex flex-wrap items-center gap-4 mt-3">
          {cert.code && (
            <span className="inline-block text-xs text-accent-cyan/80 bg-accent-cyan/5 border border-accent-cyan/10 px-2 py-0.5 rounded-md font-mono">
              {cert.code}
            </span>
          )}
          {cert.link && (
            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-blue hover:text-accent-purple transition-colors">
              View Credential
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  const { ref, animationProps } = useScrollAnimation();

  return (
    <section id="certifications" className="relative">
      <div className="section-divider" />
      <div className="section-container">
        <motion.div ref={ref} {...animationProps}>
          <h2
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: "var(--font-family-heading)" }}
          >
            Certifications <span className="gradient-text">& Achievements</span>
          </h2>
          <p className="text-text-muted mb-8 text-sm uppercase tracking-widest">
            Credentials & Recognition
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <CertCard key={i} cert={cert} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 mb-8"
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: "var(--font-family-heading)" }}
          >
            Research <span className="gradient-text">& Publications</span>
          </h2>
          <p className="text-text-muted text-sm uppercase tracking-widest">
            Academic Contributions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {publications.map((paper, i) => (
            <PaperCard key={i} paper={paper} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
