"use client";

import { useState, useMemo, useRef, useEffect } from 'react';
import MatchCard from './MatchCard';
import { MatchCardSkeleton, LiveMatchSkeleton } from './Skeleton';

export default function MatchGrid({ matches = [], loading, compact, defaultTab, showSearch = true, showLeagueFilter = true, filterSport }: any) {
  const [tab, setTab] = useState(defaultTab || 'live');
  const [search, setSearch] = useState('');
  const [selectedLeague, setSelectedLeague] = useState<string | null>(null);
  const shelfRef = useRef<HTMLDivElement>(null);

  const tabs = [
    { id: 'live', label: '🔴 Live', filter: (m: any) => m.status === 'live' },
    { id: 'upcoming', label: '⏳ Upcoming', filter: (m: any) => m.status === 'upcoming' },
    { id: 'finished', label: '✅ Finished', filter: (m: any) => m.status === 'finished' },
    { id: 'all', label: '📋 All', filter: () => true },
  ];

  const sportIcons: Record<string, string> = {
    football: '⚽',
    basketball: '🏀',
    tennis: '🎾',
    motorsport: '🏎️',
    rugby: '🏉',
    hockey: '🏒',
    cricket: '🏏',
    mma: '🥊',
    baseball: '⚾',
    americanFootball: '🏈',
  };

  const leagues = useMemo(() => {
    const leagueMap = new Map<string, number>();
    for (const m of matches) {
      if (m.league) {
        leagueMap.set(m.league, (leagueMap.get(m.league) || 0) + 1);
      }
    }
    return Array.from(leagueMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [matches]);

  const filtered = useMemo(() => {
    const t = tabs.find(t => t.id === tab);
    if (!t) return matches;

    let result = matches.filter(t.filter);

    if (filterSport) {
      result = result.filter((m: any) => (m.sport || 'football') === filterSport);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((m: any) =>
        m.homeTeam?.toLowerCase().includes(q) ||
        m.awayTeam?.toLowerCase().includes(q) ||
        m.league?.toLowerCase().includes(q)
      );
    }

    if (selectedLeague) {
      result = result.filter((m: any) => m.league === selectedLeague);
    }

    return result.sort((a: any, b: any) => {
      if (a.status === 'live' && b.status !== 'live') return -1;
      if (b.status === 'live' && a.status !== 'live') return 1;
      return a.priority - b.priority || a.timestamp - b.timestamp;
    });
  }, [matches, tab, search, selectedLeague, filterSport]);

  const scrollShelf = (dir: 'left' | 'right') => {
    if (shelfRef.current) {
      shelfRef.current.scrollBy({ left: dir === 'left' ? -200 : 200, behavior: 'smooth' });
    }
  };

  const leagueColors: Record<string, string> = {
    'Premier League': 'from-blue-600 to-indigo-600',
    'La Liga': 'from-red-600 to-orange-600',
    'Bundesliga': 'from-yellow-500 to-amber-600',
    'Serie A': 'from-green-600 to-emerald-600',
    'Ligue 1': 'from-purple-600 to-violet-600',
    'Champions League': 'from-blue-700 to-indigo-700',
    'Europa League': 'from-orange-600 to-amber-600',
  };

  return (
    <div className="space-y-5">
      {showSearch && (
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search teams, leagues..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 dark:bg-zinc-900/80 border border-white/10 dark:border-zinc-800/60 text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
          />
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all active:scale-95 ${
              tab === t.id
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(124,58,237,0.25)]'
                : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {showLeagueFilter && leagues.length > 2 && (
        <div className="relative group">
          <button
            onClick={() => scrollShelf('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-zinc-900/80 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 opacity-0 group-hover:opacity-100 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div ref={shelfRef} className="league-shelf flex gap-2 overflow-x-auto py-1 px-1">
            <button
              onClick={() => setSelectedLeague(null)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                !selectedLeague
                  ? 'bg-violet-600 text-white border-violet-500'
                  : 'bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              All Leagues
            </button>
            {leagues.map(({ name, count }) => {
              const gradient = leagueColors[name] || 'from-gray-600 to-gray-700';
              return (
                <button
                  key={name}
                  onClick={() => setSelectedLeague(selectedLeague === name ? null : name)}
                  className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                    selectedLeague === name
                      ? `bg-gradient-to-r ${gradient} text-white border-transparent`
                      : 'bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${selectedLeague === name ? 'bg-white/20' : 'bg-white/10'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => scrollShelf('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-zinc-900/80 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 opacity-0 group-hover:opacity-100 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {loading ? (
        compact ? (
          <div className="space-y-2">
            {[1,2,3].map(i => <LiveMatchSkeleton key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1,2,3,4,5,6].map(i => <MatchCardSkeleton key={i} />)}
          </div>
        )
      ) : filtered.length === 0 ? (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zinc-800/50 flex items-center justify-center">
            <svg className="w-8 h-8 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <p className="text-zinc-500 text-sm font-medium">No matches found</p>
          <p className="text-zinc-600 text-xs mt-1">Try adjusting your search or filters</p>
        </div>
      ) : compact ? (
        <div className="space-y-2">
          {filtered.slice(0, 5).map((m: any) => (
            <MatchCard key={m.id} match={m} compact />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((m: any, i: number) => (
            <div key={m.id} className="animate-slide-in" style={{ animationDelay: `${i * 50}ms` }}>
              <MatchCard match={m} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
