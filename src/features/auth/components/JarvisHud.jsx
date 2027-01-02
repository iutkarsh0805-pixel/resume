import React from 'react';

export default function JarvisHud({ message = "SYSTEM ONLINE", status = "WELCOME BACK, SIR" }) {
  return (
    <div className="jarvis-hud-overlay pointer-events-none select-none text-cyan-400 font-mono text-xs flex flex-col items-center gap-1 my-2">
      <div className="tracking-widest uppercase text-center text-cyan-300 drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]">
        [&nbsp;{message}&nbsp;]
      </div>
      <div className="text-yellow-400 text-[10px] tracking-wider opacity-80 uppercase">
        {status}
      </div>
    </div>
  );
}
