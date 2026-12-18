"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useState, type ReactNode } from "react";

const layers = [
  { color: "bg-[#2b5876]", zIndex: "z-30", delay: 0.2 },
  { color: "bg-[#244a63]", zIndex: "z-20", delay: 0.4 },
  { color: "bg-[#1d3c51]", zIndex: "z-10", delay: 0.6 },
];

const variants = {
  initial: { x: "100%", width: "100%" },
  animate: { x: "0%", width: "0%" },
  exit: { x: ["0%", "100%"], width: ["0%", "100%"] },
};

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [transition, setTransition] = useState({
    pathname,
    sequence: 0,
    contentReady: false,
  });

  if (transition.pathname !== pathname) {
    setTransition({ pathname, sequence: transition.sequence + 1, contentReady: false });
  }

  const { sequence, contentReady } = transition;
  // In wait mode the incoming overlay mounts fully covered, after the old one exits.
  const revealBehindOverlay = useCallback((overlay: HTMLDivElement | null) => {
    if (overlay) {
      setTransition((current) =>
        current.sequence === sequence && !current.contentReady
          ? { ...current, contentReady: true }
          : current,
      );
    }
  }, [sequence]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={sequence}
          ref={revealBehindOverlay}
          aria-hidden="true"
          className="page-transition-overlay motion-reduce:hidden"
        >
          {layers.map(({ color, zIndex, delay }) => (
            <motion.div
              key={color}
              className={`pointer-events-none fixed inset-y-0 right-full ${color} ${zIndex}`}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ delay, duration: 0.6, ease: "easeInOut" }}
            />
          ))}
        </motion.div>
      </AnimatePresence>
      <div id="page-content" className={contentReady ? undefined : "invisible motion-reduce:visible"}>
        {children}
      </div>
    </>
  );
}
