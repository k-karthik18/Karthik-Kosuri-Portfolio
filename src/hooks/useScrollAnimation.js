import { useRef } from "react";
import { useInView } from "framer-motion";

/**
 * Custom hook for scroll-triggered animations using Framer Motion.
 * Returns a ref and animation props to spread onto motion components.
 */
export function useScrollAnimation({ once = true, amount = 0.2, delay = 0 } = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount });

  const animationProps = {
    initial: { opacity: 0, y: 40 },
    animate: isInView
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 40 },
    transition: {
      duration: 0.6,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  };

  return { ref, isInView, animationProps };
}

/**
 * Stagger variant: returns animation props with incremental delay
 * based on the item index.
 */
export function useStaggerAnimation(index, { once = true, amount = 0.2 } = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount });

  const animationProps = {
    initial: { opacity: 0, y: 30, scale: 0.97 },
    animate: isInView
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 30, scale: 0.97 },
    transition: {
      duration: 0.5,
      delay: index * 0.12,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  };

  return { ref, isInView, animationProps };
}
