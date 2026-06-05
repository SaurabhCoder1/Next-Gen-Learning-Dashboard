'use client';

import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="h-16 w-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6 shadow-lg shadow-red-500/5">
        <AlertCircle className="h-8 w-8 text-red-500" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">Workspace Synchronisation Failed</h2>
      <p className="text-zinc-400 text-sm max-w-sm mb-6">
        {error.message || "An issue occurred while securely stream-fetching database architecture rows."}
      </p>
      <button
        onClick={() => reset()}
        className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-sm text-zinc-200 rounded-xl transition-all duration-200 shadow-md active:scale-95"
      >
        <RotateCcw className="h-4 w-4" />
        Retry Syncing
      </button>
    </div>
  );
}