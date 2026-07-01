import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../constants/data";

const TYPING_SPEED = 80;
const DELETING_SPEED = 40;
const PAUSE_BEFORE_DELETE = 2200;
const PAUSE_BEFORE_TYPE = 500;

function useTypewriter(strings) {
  const [displayText, setDisplayText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const current = strings[stringIndex];

    if (!isDeleting) {
      if (displayText.length < current.length) {
        return setTimeout(
          () => setDisplayText(current.slice(0, displayText.length + 1)),
          TYPING_SPEED
        );
      }
      return setTimeout(() => setIsDeleting(true), PAUSE_BEFORE_DELETE);
    }

    if (displayText.length > 0) {
      return setTimeout(
        () => setDisplayText(current.slice(0, displayText.length - 1)),
        DELETING_SPEED
      );
    }

    setIsDeleting(false);
    setStringIndex((prev) => (prev + 1) % strings.length);
    return setTimeout(() => { }, PAUSE_BEFORE_TYPE);
  }, [displayText, isDeleting, stringIndex, strings]);

  useEffect(() => {
    const timer = tick();
    return () => clearTimeout(timer);
  }, [tick]);

  return displayText;
}

export default function Hero() {
  const displayText = useTypewriter(personalInfo.roles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Content */}
      <div className="section-container relative z-10 w-full flex-grow flex items-center justify-center !pt-24 lg:!pt-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full lg:-translate-y-8">
          {/* Left Column: Portrait Photo */}
          <div className="lg:col-span-5 flex justify-center items-center order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-full max-w-md lg:max-w-lg overflow-visible group flex justify-center items-center"
            >
              {/* Main Image with blending gradient mask */}
              <div
                className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[450px] lg:h-[450px]"
                style={{
                  maskImage: "radial-gradient(closest-side, black 65%, transparent 100%)",
                  WebkitMaskImage: "radial-gradient(closest-side, black 65%, transparent 100%)"
                }}
              >
                <img
                  src="/images/karthik_hero.png"
                  alt="Karthik Kosuri Portrait"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Text Info */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:pl-4">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary text-sm md:text-base tracking-widest uppercase mb-4 font-semibold"
            >
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              style={{ fontFamily: "var(--font-family-heading)" }}
            >
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            {/* Typewriter Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl sm:text-2xl md:text-3xl text-text-secondary font-light mb-14 lg:mb-16 min-h-[48px] flex items-center justify-center lg:justify-start"
            >
              <span>{displayText}</span>
              <span className="typewriter-cursor" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-6"
            >
              <a href="#projects" className="glow-btn glow-btn-primary">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                View Projects
              </a>
              <a href="#contact" className="glow-btn glow-btn-outline">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Me
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-text-muted text-xs tracking-widest uppercase">Scroll</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-text-muted">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
