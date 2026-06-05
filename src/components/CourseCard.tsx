'use client';

import React from 'react';
import * as Icons from 'lucide-react';
// इसे बदलकर नीचे वाला रास्ता लिख दें
import { BentoTileWrapper } from './BentoTileWrapper';
import { motion } from 'framer-motion';
import { Course } from '@/types';

export default function CourseCard({ course }: { course: Course }) {
  // Dynamic Icon Loader Helper
  const IconComponent = (Icons as any)[course.icon_name] || Icons.BookOpen;

  return (
    <BentoTileWrapper className="min-h-[200px]">
      <div className="flex justify-between items-start mb-6">
        <div className="h-12 w-12 rounded-2xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center text-zinc-300 group-hover:text-violet-400 group-hover:bg-violet-950/30 group-hover:border-violet-500/30 transition-all duration-300 shadow-inner">
          <IconComponent className="h-5 w-5" />
        </div>
        <span className="text-xs font-semibold bg-zinc-800 text-zinc-400 px-2.5 py-1 rounded-md border border-zinc-700/30">
          {course.progress}% Done
        </span>
      </div>

      <div>
        <h3 className="font-semibold text-white tracking-wide mb-4 text-base line-clamp-1 group-hover:text-violet-300 transition-colors">
          {course.title}
        </h3>
        
        {/* Custom Hardware-Accelerated Progress Bar */}
        <div className="w-full h-2 bg-zinc-800/80 rounded-full overflow-hidden border border-zinc-700/20">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 rounded-full"
          />
        </div>
      </div>
    </BentoTileWrapper>
  );
}