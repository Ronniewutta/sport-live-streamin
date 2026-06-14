"use client";

import { useState, useEffect } from 'react';
import { toggleFavorite, isFavorite } from '@/lib/utils/favorites';

interface FavoriteButtonProps {
  teamName: string;
  className?: string;
}

export default function FavoriteButton({ teamName, className = '' }: FavoriteButtonProps) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(isFavorite(teamName));
  }, [teamName]);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFav(toggleFavorite(teamName));
  };

  return (
    <button
      onClick={handleClick}
      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all active:scale-90 ${
        fav
          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          : 'bg-white/5 text-zinc-500 border border-white/10 hover:bg-white/10 hover:text-zinc-300'
      } ${className}`}
      title={fav ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg className="w-4 h-4" fill={fav ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    </button>
  );
}
