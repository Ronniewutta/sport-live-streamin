"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import MatchCountdown from './MatchCountdown';
import FavoriteButton from './FavoriteButton';
import LiveMinute from './LiveMinute';
import TeamBadge from './TeamBadge';
import { getTeamDisplay } from '@/lib/teamUtils';

export default function MatchCard({ match, compact }: any) {
  const [streaming, setStreaming] = useState(false);
  const [liveMinute, setLiveMinute] = useState(0);

  const homeTeam = getTeamDisplay(match, 'home');
  const awayTeam = getTeamDisplay(match, 'away');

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

  const sport = match.sport || 'football';

  useEffect(() => {
    if (match.status === 'live' && match.timestamp) {
      const calc = () => {
        const elapsed = Math.floor((Date.now() - match.timestamp) / 60000);
        setLiveMinute(Math.max(0, Math.min(elapsed, 120)));
      };
      calc();
      const interval = setInterval(calc, 30000);
      return () => clearInterval(interval);
    }
  }, [match.status, match.timestamp]);

  const statusColors: Record<string, string> = {
    live: 'bg-red-600/20 text-red-400 border-red-500/30',
    upcoming: 'bg-amber-600/20 text-amber-400 border-amber-500/30',
    finished: 'bg-gray-600/20 text-gray-400 border-gray-500/30',
  };

  const statusBadge: Record<string, string> = {
    live: '🔴 LIVE',
    upcoming: '⏳ UPCOMING',
    finished: '✅ FINISHED',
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

  const leagueColor = leagueColors[match.league] || 'from-gray-600 to-gray-700';

  if (compact) {
    return (
      <Link href={`/watch/${match.id}`} className="block group">
        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-xl p-3 hover:bg-white/10 dark:hover:bg-zinc-800/80 hover:border-violet-500/30 active:scale-[0.98] transition-all">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              <span className="text-sm" title={sport}>{sportIcons[sport] || '⚽'}</span>
              <TeamBadge team={homeTeam} size="xs" />
              <span className="font-medium text-zinc-900 dark:text-white text-sm truncate">
                {match.homeTeam}
              </span>
            </div>
            {match.status === 'live' ? (
              <div className="flex items-center gap-2 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-base font-bold text-red-400 tabular-nums">
                  {match.score.home} - {match.score.away}
                </span>
              </div>
            ) : match.status === 'finished' ? (
              <span className="text-base font-bold text-zinc-400 tabular-nums shrink-0">
                {match.score.home} - {match.score.away}
              </span>
            ) : (
              <span className="text-xs font-medium text-amber-400 shrink-0">
                {match.time}
              </span>
            )}
            <div className="flex items-center gap-1.5 flex-1 min-w-0 justify-end">
              <span className="font-medium text-zinc-900 dark:text-white text-sm truncate">
                {match.awayTeam}
              </span>
              <TeamBadge team={awayTeam} size="xs" />
            </div>
          </div>
          {match.status === 'live' && (
            <div className="mt-2 flex items-center gap-1.5">
              <LiveMinute startTime={match.timestamp} />
            </div>
          )}
        </div>
      </Link>
    );
  }

  return (
    <div className={`relative group bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border ${
      match.status === 'live' ? 'border-red-500/30' : 'border-white/10 dark:border-zinc-800/60'
    } rounded-2xl overflow-hidden hover:border-violet-500/40 transition-all`}>
      {match.status === 'live' && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 via-red-500 to-red-600 animate-pulse" />
      )}

      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusColors[match.status] || statusColors.upcoming}`}>
              {statusBadge[match.status] || match.status}
            </span>
            {match.status === 'live' && (
              <LiveMinute startTime={match.timestamp} />
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm" title={sport}>{sportIcons[sport] || '⚽'}</span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${leagueColor}`}>
              {match.league}
            </span>
            <FavoriteButton teamName={match.homeTeam} />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 py-3">
          <div className="flex-1 text-right">
            <div className="flex justify-center mb-2">
              <TeamBadge team={homeTeam} size="lg" />
            </div>
            <p className="text-zinc-900 dark:text-white font-semibold text-sm leading-tight">{match.homeTeam}</p>
          </div>

          <div className="shrink-0 text-center min-w-[90px]">
            {match.status === 'live' ? (
              <div className="text-3xl font-black text-white tabular-nums tracking-tight">
                <span className="text-red-400">{match.score.home}</span>
                <span className="mx-1.5 text-red-400">:</span>
                <span className="text-red-400">{match.score.away}</span>
              </div>
            ) : match.status === 'finished' ? (
              <div className="text-3xl font-black text-zinc-300 tabular-nums tracking-tight">
                {match.score.home}<span className="mx-1 text-zinc-500">:</span>{match.score.away}
              </div>
            ) : (
              <MatchCountdown timestamp={match.timestamp} />
            )}
            <p className="text-[10px] text-zinc-500 font-medium mt-0.5">{match.time}</p>
          </div>

          <div className="flex-1 text-left">
            <div className="flex justify-center mb-2">
              <TeamBadge team={awayTeam} size="lg" />
            </div>
            <p className="text-zinc-900 dark:text-white font-semibold text-sm leading-tight">{match.awayTeam}</p>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {match.status === 'live' && match.sources?.length > 0 ? (
            <>
              {match.sources.slice(0, 2).map((source: string, i: number) => (
                <Link
                  key={i}
                  href={`/watch/${match.id}`}
                  className="block w-full px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-bold text-xs text-center shadow-[0_0_12px_rgba(124,58,237,0.2)] hover:shadow-[0_0_18px_rgba(124,58,237,0.4)] active:scale-[0.98] transition-all"
                >
                  ▶ Watch {source} Stream
                </Link>
              ))}
            </>
          ) : (
            <Link
              href={`/watch/${match.id}`}
              className="block w-full px-4 py-2.5 bg-white/10 hover:bg-white/15 text-zinc-300 rounded-xl font-medium text-xs text-center active:scale-[0.98] transition-all"
            >
              {match.status === 'live' ? '▶ Watch Match' : match.status === 'upcoming' ? '📅 View Details' : '📺 Replay'}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
