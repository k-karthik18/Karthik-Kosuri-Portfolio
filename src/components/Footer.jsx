import { motion } from "framer-motion";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { personalInfo } from "../constants/data";

export default function Footer() {
  const { ref, animationProps } = useScrollAnimation();

  return (
    <footer id="contact" className="relative w-full">
      <div className="section-divider" />
      <div className="section-container flex flex-col items-center">
        {/* Minimalist Floating Contact Section */}
        <motion.div ref={ref} {...animationProps} className="relative w-full max-w-4xl mx-auto py-20 flex flex-col items-center justify-center text-center">
          
          {/* Ambient Centered Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[300px] bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

          {/* Badge */}
          <div className="relative z-10 inline-flex items-center gap-2.5 px-4 py-2 mb-8 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-cyan shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
            </span>
            <span className="text-xs font-medium text-accent-cyan tracking-wider uppercase">
              Available for opportunities
            </span>
          </div>

          {/* Heading */}
          <h2 className="relative z-10 text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight" style={{ fontFamily: "var(--font-family-heading)" }}>
            Let's create something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-cyan">extraordinary.</span>
          </h2>

          {/* Paragraph */}
          <p className="relative z-10 text-text-secondary text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to bring your visions to life.
          </p>

          {/* Modern Rectangular Action Buttons & Info */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 w-full sm:w-auto mt-4">
            
            {/* Email Column */}
            <div className="flex flex-col items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="glow-btn glow-btn-primary w-full sm:w-56 flex justify-center"
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                Send an Email
              </a>
              <span className="text-sm text-text-muted hover:text-accent-purple transition-colors cursor-pointer">{personalInfo.email}</span>
            </div>

            {/* Phone Column */}
            <div className="flex flex-col items-center gap-3">
              <a
                href={`tel:${personalInfo.phone}`}
                className="glow-btn glow-btn-primary w-full sm:w-56 flex justify-center"
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.213-3.913-6.809-6.81l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Schedule a Call
              </a>
              <span className="text-sm text-text-muted hover:text-accent-cyan transition-colors cursor-pointer">{personalInfo.phone}</span>
            </div>

          </div>
        </motion.div>
        <br />

        {/* Bottom bar */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-text-muted text-sm pb-4">
          <p className="order-2 sm:order-1 flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            <span>Made with <span className="text-red-500">❤️</span> by <span className="text-text-primary font-medium">Karthik Kosuri</span></span>
          </p>
          <div className="flex items-center gap-5 order-1 sm:order-2">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary hover:scale-110 transition-all duration-200"
              aria-label="GitHub"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary hover:scale-110 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-text-primary hover:scale-110 transition-all duration-200"
              aria-label="Email"
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
