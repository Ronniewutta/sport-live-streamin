"use client";

import { useState, useEffect } from 'react';

interface LiveMinuteProps {
  startTime: number;
  className?: string;
}

export default function LiveMinute({ startTime, className = '' }: LiveMinuteProps) {
  const [minute, setMinute] = useState(0);

  useEffect(() => {
    const calc = () => {
      const elapsed = Math.floor((Date.now() - startTime) / 60000);
      setMinute(Math.max(0, Math.min(elapsed, 120)));
    };
    calc();
    const interval = setInterval(calc, 30000);
    return () => clearInterval(interval);
  }, [startTime]);

  const display = minute > 90 ? `90+${minute - 90}'` : `${minute}'`;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-bold uppercase tracking-wider ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
      {display}
    </span>
  );
}
