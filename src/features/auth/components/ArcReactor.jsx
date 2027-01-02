import React from 'react';

export default function ArcReactor() {
  return (
    <div className="arc-reactor-container flex items-center justify-center relative my-4">
      <div className="relative w-24 h-24 rounded-full border-4 border-cyan-400 border-opacity-40 flex items-center justify-center animate-spin-slow shadow-[0_0_25px_rgba(0,229,255,0.6)]">
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-yellow-400 flex items-center justify-center animate-reverse-spin">
          <div className="w-10 h-10 rounded-full bg-cyan-300 shadow-[0_0_20px_#00e5ff] flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_10px_#ffffff]" />
          </div>
        </div>
      </div>
    </div>
  );
}
