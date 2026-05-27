"use client";

import { motion } from "framer-motion";

export function AnimatedImageToSTL() {
  return (
    <motion.svg
      viewBox="0 0 640 420"
      className="h-full w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      role="img"
      aria-label="Image transforming into a 3D model"
    >
      <defs>
        <linearGradient id="imagePanel" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#40c9a2" />
          <stop offset="100%" stopColor="#5ab1ff" />
        </linearGradient>
        <linearGradient id="cubeFace" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffb199" />
          <stop offset="100%" stopColor="#ff7a66" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" rx="30" fill="currentColor" className="text-white/50 dark:text-white/5" />
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 3.2, repeat: Infinity }}>
        <rect x="68" y="92" width="180" height="210" rx="22" fill="#ffffff" opacity="0.95" />
        <rect x="88" y="116" width="140" height="132" rx="16" fill="url(#imagePanel)" />
        <circle cx="124" cy="150" r="16" fill="#fff6cc" />
        <path d="M92 234l42-52 28 30 22-24 42 46z" fill="#15202b" opacity="0.58" />
        <rect x="94" y="264" width="94" height="10" rx="5" fill="#d7e2ea" />
      </motion.g>
      <motion.g
        animate={{ x: [0, 18, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <path d="M294 196h116" stroke="#40c9a2" strokeWidth="16" strokeLinecap="round" />
        <path d="M394 160l48 44-48 44" fill="none" stroke="#40c9a2" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <motion.g animate={{ rotate: [0, 4, 0], y: [0, 6, 0] }} transition={{ duration: 3, repeat: Infinity }}>
        <path d="M462 142l82-42 82 42-82 44z" fill="#ffc7b8" />
        <path d="M462 142v110l82 50V186z" fill="url(#cubeFace)" />
        <path d="M626 142v110l-82 50V186z" fill="#d85d72" />
        <path d="M492 158l52-26 52 26-52 28z" fill="#fff0e8" opacity="0.5" />
        <path d="M494 230l34 20 34-60 34 28" fill="none" stroke="#fff7f1" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity="0.78" />
      </motion.g>
      <motion.path
        d="M110 338c90 26 232 32 410-2"
        fill="none"
        stroke="#15202b"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.08"
        animate={{ pathLength: [0.2, 1, 0.2] }}
        transition={{ duration: 3.4, repeat: Infinity }}
      />
    </motion.svg>
  );
}
