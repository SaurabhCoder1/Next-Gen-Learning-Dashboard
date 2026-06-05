import React from 'react';
// इसे बदलकर नीचे वाला रास्ता लिख दें
import { BentoTileWrapper } from './BentoTileWrapper';
import { Flame, Trophy } from 'lucide-react';

export default function HeroTile() {
  return (
    <BentoTileWrapper className="md:col-span-2 flex flex-col justify-between bg-gradient-to-r from-zinc-900 via-zinc-900 to-violet-950/30">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/80 border border-zinc-700/50 text-xs text-zinc-400 mb-4">
          <Trophy className="h-3.5 w-3.5 text-amber-500" />
          Top 5% of Elite Learners
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
          Welcome back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">Alex</span> ✨
        </h1>
        <p className="text-zinc-400 text-sm max-w-md">
          You are on a roll! Complete your next milestone to maintain your learning streak.
        </p>
      </div>

      <div className="flex items-center gap-6 mt-6 pt-6 border-t border-zinc-800/60">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shadow-lg shadow-amber-500/5">
            <Flame className="h-6 w-6 text-amber-500 animate-pulse" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">18 Days</div>
            <div className="text-xs text-zinc-500">Daily Learning Streak</div>
          </div>
        </div>
      </div>
    </BentoTileWrapper>
  );
}