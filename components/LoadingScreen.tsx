"use client";

import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-void"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: "none" }}
      transition={{ delay: 1.8, duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div className="relative grid h-40 w-40 place-items-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-cyanx/40"
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ rotate: { duration: 2.2, repeat: Infinity, ease: "linear" }, scale: { duration: 1.4, repeat: Infinity } }}
        />
        <motion.div
          className="absolute inset-5 rounded-full border border-violex/40"
          animate={{ rotate: -360 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
        />
        <motion.span className="holo-text text-3xl font-black tracking-normal">BK</motion.span>
      </motion.div>
    </motion.div>
  );
}
