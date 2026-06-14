"use client";

import { useState } from 'react';

export default function TeamBadge({ team, size = 'md', showLabel = false }: { team: any; size?: string; showLabel?: boolean }) {
  const [imgError, setImgError] = useState(false);
  const [flagError, setFlagError] = useState(false);

  const sizeMap: Record<string, string> = {
    xs: 'w-6 h-6 text-[8px]',
    sm: 'w-8 h-8 text-[9px]',
    md: 'w-12 h-12 text-xs',
    lg: 'w-16 h-16 text-sm',
    xl: 'w-20 h-20 text-base',
  };

  const flagSizeMap: Record<string, string> = {
    xs: 'w-3 h-2',
    sm: 'w-4 h-3',
    md: 'w-5 h-3.5',
    lg: 'w-6 h-4',
    xl: 'w-7 h-5',
  };

  const imgSrc = team.isNational ? team.flagUrl : team.logo;
  const useImg = imgSrc && !imgError;
  const showFlagBadge = !team.isNational && team.flagUrl && !flagError;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <div className={`${sizeMap[size] || sizeMap.md} rounded-full overflow-hidden flex items-center justify-center shrink-0 ${
          team.isNational
            ? 'bg-gradient-to-br from-blue-900/40 to-red-900/40 border border-white/10'
            : 'bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border border-violet-500/20'
        }`}>
          {useImg ? (
            <img
              src={imgSrc}
              alt={team.name}
              className={`object-cover ${team.isNational ? 'w-full h-full' : 'w-full h-full'}`}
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
        {showFlagBadge && (
          <div className="absolute -bottom-0.5 -right-0.5 rounded-full overflow-hidden border border-zinc-800 shadow-sm">
            <img
              src={team.flagUrl}
              alt="flag"
              className={`${flagSizeMap[size] || flagSizeMap.md} object-cover`}
              onError={() => setFlagError(true)}
            />
          </div>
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
