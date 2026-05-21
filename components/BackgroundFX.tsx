"use client";

import { motion } from "framer-motion";

export function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-radial-grid">
      <motion.div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(circle at var(--cursor-x) var(--cursor-y), rgba(88,230,255,.18), transparent 26rem)"
        }}
      />
      <motion.div
        className="grid-floor absolute inset-x-[-20%] bottom-[-20%] h-[70vh] rotate-[-2deg] opacity-60"
        animate={{ backgroundPosition: ["0px 0px", "64px 64px"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      {Array.from({ length: 42 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-cyanx/70 shadow-glow"
          style={{ left: `${(index * 29) % 100}%`, top: `${(index * 47) % 100}%` }}
          animate={{ y: [-18, 18, -18], opacity: [0.2, 0.9, 0.2], scale: [0.7, 1.5, 0.7] }}
          transition={{ duration: 4 + (index % 7), repeat: Infinity, delay: index * 0.08 }}
        />
      ))}
    </div>
  );
}
