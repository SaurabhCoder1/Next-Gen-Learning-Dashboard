import React from 'react';
// इसे बदलकर नीचे वाला रास्ता लिख दें
import { BentoTileWrapper } from './BentoTileWrapper';
import { Calendar } from 'lucide-react';

export default function ActivityTile() {
  // Creating a matrix for a mock contribution graph
  const blocks = Array.from({ length: 28 }, (_, i) => {
    const levels = ['bg-zinc-800', 'bg-violet-900/60', 'bg-violet-700', 'bg-violet-500'];
    // Randomize for demonstration
    const randomLevel = levels[Math.floor(Math.random() * levels.length)];
    return randomLevel;
  });

  return (
    <BentoTileWrapper className="lg:col-span-1 md:col-span-2 flex flex-col justify-between">
      <div className="mb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-400 mb-1">
          <Calendar className="h-3.5 w-3.5 text-fuchsia-400" />
          Learning Velocity
        </div>
        <h3 className="text-lg font-bold text-white">Consistency Matrix</h3>
      </div>

      {/* Grid Matrix Layout */}
      <div className="grid grid-cols-7 gap-2 my-auto">
        {blocks.map((bgClass, idx) => (
          <div
            key={idx}
            className={`w-full aspect-square rounded-[4px] ${bgClass} transition-all duration-300 hover:scale-115 hover:shadow-[0_0_8px_rgba(139,92,246,0.5)]`}
          />
        ))}
      </div>

      <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-2">
        <span>Less active</span>
        <span>More active</span>
      </div>
    </BentoTileWrapper>
  );
}