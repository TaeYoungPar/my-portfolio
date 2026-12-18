"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

const layers = [
  { color: "bg-[#2b5876]", zIndex: "z-30", delay: 0 },
  { color: "bg-[#244a63]", zIndex: "z-20", delay: 0.12 },
  { color: "bg-[#1d3c51]", zIndex: "z-10", delay: 0.24 },
];

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [transition, setTransition] = useState({
    pathname,
    sequence: 0,
    complete: false,
  });

  if (transition.pathname !== pathname) {
    setTransition({ pathname, sequence: transition.sequence + 1, complete: false });
  }

  const { sequence, complete } = transition;

  function revealContent() {
    setTransition((current) =>
      current.sequence === sequence ? { ...current, complete: true } : current,
    );
  }

  return (
    <>
      {!complete && (
        <div key={sequence} aria-hidden="true" className="page-transition-overlay motion-reduce:hidden">
          {layers.map(({ color, zIndex, delay }, index) => (
            <motion.div
              key={color}
              className={`pointer-events-none fixed inset-y-0 right-full ${color} ${zIndex}`}
              initial={{ x: "100%", width: "100%" }}
              animate={{ x: "0%", width: "0%" }}
              transition={{ delay, duration: 0.45, ease: "easeInOut" }}
              onAnimationComplete={index === layers.length - 1 ? revealContent : undefined}
            />
          ))}
        </div>
      )}
      <div id="page-content" className={complete ? undefined : "invisible motion-reduce:visible"}>
        {children}
      </div>
    </>
  );
}
