import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col md:flex-row">
      {/* Sidebar Skeleton */}
      <div className="hidden md:block w-16 lg:w-64 bg-zinc-950 border-r border-zinc-900 p-4 h-screen" />

      {/* Main Content Skeleton */}
      <div className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8 animate-pulse">
        <div className="space-y-2">
          <div className="h-3 w-20 bg-zinc-800 rounded-full" />
          <div className="h-7 w-48 bg-zinc-800 rounded-full" />
        </div>

        {/* Bento Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Large Hero Card */}
          <div className="md:col-span-2 h-[220px] bg-zinc-900/60 border border-zinc-800/50 rounded-3xl p-6" />
          {/* Activity Grid Card */}
          <div className="h-[220px] bg-zinc-900/60 border border-zinc-800/50 rounded-3xl p-6" />
          {/* 3 Course Cards */}
          <div className="h-[200px] bg-zinc-900/60 border border-zinc-800/50 rounded-3xl p-6" />
          <div className="h-[200px] bg-zinc-900/60 border border-zinc-800/50 rounded-3xl p-6" />
          <div className="h-[200px] bg-zinc-900/60 border border-zinc-800/50 rounded-3xl p-6" />
        </div>
      </div>
    </div>
  );
}