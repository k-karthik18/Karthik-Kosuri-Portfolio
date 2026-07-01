import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Footer from "./components/Footer";

function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });

  const handleMouseMove = useCallback((e) => {
    setPos({ x: e.clientX, y: e.clientY });
    // Trail follows with a slight delay via CSS transition
    setTimeout(() => setTrailPos({ x: e.clientX, y: e.clientY }), 50);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          transform: `translate(${pos.x - 3.5}px, ${pos.y - 3.5}px)`,
        }}
      />
      <div
        className="cursor-trail"
        style={{
          transform: `translate(${trailPos.x - 13}px, ${trailPos.y - 13}px)`,
        }}
      />
    </>
  );
}

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      <div className="orb orb-purple" style={{ top: "10%", left: "5%" }} />
      <div className="orb orb-blue" style={{ top: "40%", right: "10%" }} />
      <div className="orb orb-cyan" style={{ bottom: "15%", left: "30%" }} />
    </div>
  );
}

export default function App() {
  return (
    <>
      <CustomCursor />
      <FloatingOrbs />

      <Navbar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Footer />
      </motion.main>
    </>
  );
}
