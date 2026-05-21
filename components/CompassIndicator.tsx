"use client";

import { motion } from "framer-motion";
import { navModules, SectionId } from "@/lib/portfolio-data";

const SIZE = 360;
const R = SIZE / 2; // 180

type Props = { hoveredSection: SectionId | null };

export function CompassIndicator({ hoveredSection }: Props) {
  const hoveredIndex = hoveredSection
    ? navModules.findIndex((m) => m.id === hoveredSection)
    : -1;

  const hoveredItem = hoveredIndex >= 0 ? navModules[hoveredIndex] : null;

  // 0° = pointing up (About), increments clockwise
  const arrowDeg =
    hoveredIndex >= 0 ? (hoveredIndex / navModules.length) * 360 : 0;

  // RPM arc — fills clockwise from top to needle tip
  const arcR = R - 18;
  const circumference = 2 * Math.PI * arcR;
  const dashOffset = hoveredIndex >= 0
    ? circumference * (1 - arrowDeg / 360)
    : circumference;

  return (
    // Outer div is EXACTLY SIZE×SIZE — label is absolute below, doesn't affect height
    <div className="relative" style={{ width: SIZE, height: SIZE }}>

      {/* ── Static rings + tick marks + RPM arc ── */}
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="absolute inset-0"
      >
        <defs>
          <filter id="cTick">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="arcGlow">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="cBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="rgba(88,230,255,0.07)" />
            <stop offset="100%" stopColor="rgba(88,230,255,0)" />
          </radialGradient>
          {/* RPM arc gradient: cyan → seafoam → violet (like a tach going green→yellow→red) */}
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#58e6ff" stopOpacity="0.95" />
            <stop offset="40%"  stopColor="#7dffd2" stopOpacity="1" />
            <stop offset="75%"  stopColor="#a0b4ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#9b6cff" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Background fill */}
        <circle cx={R} cy={R} r={R - 2} fill="url(#cBg)" />
        {/* Outer ring */}
        <circle cx={R} cy={R} r={R - 2}  fill="none" stroke="rgba(88,230,255,0.42)" strokeWidth={1.5} />
        {/* Inner ring */}
        <circle cx={R} cy={R} r={R - 30} fill="none" stroke="rgba(88,230,255,0.12)" strokeWidth={1} />

        {/* ── RPM arc: fills from 12 o'clock clockwise to needle position ── */}
        {/* Track (dim full circle behind the arc) */}
        <circle
          cx={R} cy={R} r={arcR}
          fill="none"
          stroke="rgba(88,230,255,0.08)"
          strokeWidth={8}
        />
        <motion.circle
          cx={R}
          cy={R}
          r={arcR}
          fill="none"
          stroke="url(#arcGrad)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{
            strokeDashoffset: dashOffset,
            opacity: hoveredIndex >= 0 ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 130, damping: 20 }}
          transform={`rotate(-90, ${R}, ${R})`}
          filter="url(#arcGlow)"
        />

        {/* 36 tick marks every 10° */}
        {Array.from({ length: 36 }).map((_, i) => {
          const isCardinal = i % 9 === 0;
          const isMajor    = i % 3 === 0;
          const rad = ((i * 10) - 90) * (Math.PI / 180);
          const ro  = R - 5;
          const ri  = R - (isCardinal ? 30 : isMajor ? 19 : 12);
          return (
            <line
              key={i}
              x1={R + ro * Math.cos(rad)} y1={R + ro * Math.sin(rad)}
              x2={R + ri * Math.cos(rad)} y2={R + ri * Math.sin(rad)}
              stroke={
                isCardinal ? "#58e6ff"
                : isMajor  ? "rgba(88,230,255,0.50)"
                :             "rgba(88,230,255,0.18)"
              }
              strokeWidth={isCardinal ? 2.5 : 1}
              filter={isCardinal ? "url(#cTick)" : undefined}
            />
          );
        })}

        {/* Cross-hair */}
        <line x1={R-24} y1={R}    x2={R-12} y2={R}    stroke="rgba(88,230,255,0.28)" strokeWidth={1} />
        <line x1={R+12} y1={R}    x2={R+24} y2={R}    stroke="rgba(88,230,255,0.28)" strokeWidth={1} />
        <line x1={R}    y1={R-24} x2={R}    y2={R-12} stroke="rgba(88,230,255,0.28)" strokeWidth={1} />
        <line x1={R}    y1={R+12} x2={R}    y2={R+24} stroke="rgba(88,230,255,0.28)" strokeWidth={1} />
      </svg>

      {/* ── Rotating needle ── */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: arrowDeg }}
        transition={{ type: "spring", stiffness: 130, damping: 20 }}
        style={{ originX: "50%", originY: "50%" }}
      >
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute inset-0"
        >
          <defs>
            <linearGradient id="nGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#58e6ff" />
              <stop offset="100%" stopColor="rgba(88,230,255,0.06)" />
            </linearGradient>
            <linearGradient id="tGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="rgba(88,230,255,0.28)" />
              <stop offset="100%" stopColor="rgba(88,230,255,0.02)" />
            </linearGradient>
            <filter id="nGlow">
              <feGaussianBlur stdDeviation="5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Arrowhead — points UP at 0 deg */}
          <polygon
            points={`${R},${R - 138} ${R - 12},${R - 105} ${R + 12},${R - 105}`}
            fill="#58e6ff"
            filter="url(#nGlow)"
          />
          {/* Needle shaft */}
          <rect x={R - 3} y={R - 105} width={6} height={105} rx={3} fill="url(#nGrad)" />

          {/* Tail shaft */}
          <rect x={R - 2} y={R} width={4} height={76} rx={2} fill="url(#tGrad)" />
          {/* Tail tip */}
          <polygon
            points={`${R},${R + 80} ${R - 7},${R + 68} ${R + 7},${R + 68}`}
            fill="rgba(88,230,255,0.20)"
          />
        </svg>
      </motion.div>

      {/* Pulse ring on hover change */}
      {hoveredItem && (
        <motion.div
          key={hoveredItem.id}
          className="absolute inset-0 rounded-full"
          initial={{ opacity: 0.55, scale: 0.92 }}
          animate={{ opacity: 0, scale: 1.12 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ border: "1.5px solid rgba(88,230,255,0.55)" }}
        />
      )}

      {/* Center pivot jewel */}
      <div
        className="absolute"
        style={{
          width: 24, height: 24, borderRadius: "50%",
          background: "radial-gradient(circle at 38% 38%, #c8faff, #58e6ff 55%, #1b7fa0)",
          boxShadow: "0 0 20px rgba(88,230,255,0.95), 0 0 42px rgba(88,230,255,0.5)",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 20,
        }}
      />
      <div
        className="absolute bg-void"
        style={{
          width: 10, height: 10, borderRadius: "50%",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 21,
        }}
      />

      {/* ── Label — absolute so it doesn't affect the SIZE×SIZE layout ── */}
      <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center" style={{ top: SIZE + 18 }}>
        {hoveredItem ? (
          <motion.p
            key={hoveredItem.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-black uppercase tracking-[0.30em] text-cyanx"
          >
            {hoveredItem.label}
          </motion.p>
        ) : (
          <p className="text-sm uppercase tracking-[0.24em] text-white/30">Move to explore</p>
        )}
      </div>
    </div>
  );
}
