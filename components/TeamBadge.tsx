"use client";

import { useState } from 'react';

export default function TeamBadge({ team, size = 'md', showLabel = false }: { team: any; size?: string; showLabel?: boolean }) {
  const [imgError, setImgError] = useState(false);

  const sizeMap: Record<string, string> = {
    xs: 'w-6 h-6 text-[8px]',
    sm: 'w-8 h-8 text-[9px]',
    md: 'w-12 h-12 text-xs',
    lg: 'w-16 h-16 text-sm',
    xl: 'w-20 h-20 text-base',
  };

  const flagSizeMap: Record<string, string> = {
    xs: 'w-8 h-6',
    sm: 'w-10 h-7',
    md: 'w-14 h-10',
    lg: 'w-18 h-13',
    xl: 'w-22 h-16',
  };

  const imgSrc = team.isNational ? team.flagUrl : team.logo;
  const useImg = imgSrc && !imgError;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`${sizeMap[size] || sizeMap.md} rounded-full overflow-hidden flex items-center justify-center shrink-0 ${
        team.isNational
          ? 'bg-gradient-to-br from-blue-900/40 to-red-900/40 border border-white/10'
          : 'bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border border-violet-500/20'
      }`}>
        {useImg ? (
          <img
            src={imgSrc}
            alt={team.name}
            className={`object-cover ${team.isNational ? (flagSizeMap[size] || flagSizeMap.md) : 'w-full h-full'}`}
            onError={() => setImgError(true)}
          />
        ) : (
          <span className={`font-bold ${
            team.isNational ? 'text-blue-300' : 'text-violet-300'
          }`}>
            {team.initials}
          </span>
        )}
      </div>
      {showLabel && (
        <p className="text-zinc-900 dark:text-white font-semibold text-xs leading-tight text-center truncate max-w-[80px]">
          {team.name}
        </p>
      )}
    </div>
  );
}
