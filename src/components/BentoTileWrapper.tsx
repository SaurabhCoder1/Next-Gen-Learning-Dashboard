'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function BentoTileWrapper({ children, className }: { children: React.ReactNode; className?: string }) {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } },
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-3xl p-6 relative overflow-hidden group hover:border-violet-500/30 transition-colors duration-300 ${className}`}
    >
      {/* Background Subtle Gradient Mesh Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute -inset-px bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );
}