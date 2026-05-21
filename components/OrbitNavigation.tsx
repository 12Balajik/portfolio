"use client";

import { motion } from "framer-motion";
import { navModules, SectionId } from "@/lib/portfolio-data";

type Props = {
  activeSection: SectionId | null;
  hoveredSection: SectionId | null;
  onHover: (id: SectionId | null) => void;
  onSelect: (id: SectionId) => void;
  compact?: boolean;
};

export function OrbitNavigation({ activeSection, hoveredSection, onHover, onSelect, compact = false }: Props) {
  if (compact) {
    return (
      <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-2 sm:grid-cols-3">
        {navModules.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id || hoveredSection === item.id;
          return (
            <motion.button
              key={item.id}
              className="flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-bold backdrop-blur-2xl"
              animate={{
                borderColor: active ? "rgba(88,230,255,.78)" : "rgba(255,255,255,.14)",
                backgroundColor: active ? "rgba(88,230,255,.18)" : "rgba(255,255,255,.06)",
                boxShadow: active ? "0 0 30px rgba(88,230,255,.24)" : "0 0 0 rgba(0,0,0,0)"
              }}
              whileHover={{ y: -3, scale: 1.02 }}
              onMouseEnter={() => onHover(item.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(item.id)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(item.id)}
            >
              <Icon size={17} className="text-cyanx" />
              {item.label}
            </motion.button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2">
      {navModules.map((item, index) => {
        const angle = (index / navModules.length) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(angle) * 290;
        const y = Math.sin(angle) * 290;
        const Icon = item.icon;
        const active = activeSection === item.id || hoveredSection === item.id;
        return (
          <div
            key={item.id}
            className="pointer-events-none absolute"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <motion.button
              className="pointer-events-auto flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-bold backdrop-blur-2xl"
              animate={{
                y: [-8, 8, -8],
                borderColor: active ? "rgba(88,230,255,.78)" : "rgba(255,255,255,.14)",
                backgroundColor: active ? "rgba(88,230,255,.16)" : "rgba(255,255,255,.06)",
                boxShadow: active ? "0 0 34px rgba(88,230,255,.28)" : "0 0 0 rgba(0,0,0,0)"
              }}
              transition={{ y: { duration: 4 + index * 0.22, repeat: Infinity, ease: "easeInOut" } }}
              onMouseEnter={() => onHover(item.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(item.id)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(item.id)}
            >
              <Icon size={17} className="text-cyanx" />
              {item.label}
            </motion.button>
          </div>
        );
      })}
    </div>
  );
}
