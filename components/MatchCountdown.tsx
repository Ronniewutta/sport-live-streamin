"use client";

import { useState, useEffect } from 'react';

export default function MatchCountdown({ timestamp }: { timestamp: number }) {
  const [text, setText] = useState('--:--');

  useEffect(() => {
    function update() {
      const diff = timestamp - Date.now();
      if (diff <= 0) { setText('LIVE'); return; }
      const m = Math.floor(diff / 60000);
      const h = Math.floor(m / 60);
      const s = Math.floor((diff % 60000) / 1000);
      if (h > 0) setText(`${h}h ${m % 60}m`);
      else setText(`${m}m ${s}s`);
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [timestamp]);

  return (
    <div className="text-2xl font-black tabular-nums tracking-tight text-amber-400">
      {text}
    </div>
  );
}
