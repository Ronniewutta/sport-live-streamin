"use client";

import { useState } from 'react';

interface Stat {
  label: string;
  home: string | number;
  away: string | number;
}

interface CommentaryEvent {
  minute: string;
  text: string;
  type: 'goal' | 'card' | 'sub' | 'comment' | 'var';
}

interface MatchStatsSectionProps {
  stats?: Stat[];
  commentary?: CommentaryEvent[];
}

const eventIcons: Record<string, string> = {
  goal: '⚽',
  card: '🟨',
  sub: '🔄',
  comment: '💬',
  var: '📹',
};

const eventColors: Record<string, string> = {
  goal: 'text-green-400 bg-green-500/10 border-green-500/20',
  card: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  sub: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  comment: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20',
  var: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
};

const demoStats: Stat[] = [
  { label: 'Possession', home: '58%', away: '42%' },
  { label: 'Shots', home: 14, away: 8 },
  { label: 'Shots on Target', home: 6, away: 3 },
  { label: 'Corners', home: 7, away: 4 },
  { label: 'Fouls', home: 11, away: 14 },
  { label: 'Yellow Cards', home: 2, away: 3 },
];

const demoCommentary: CommentaryEvent[] = [
  { minute: "89'", text: "GOAL! Brilliant strike from outside the box!", type: 'goal' },
  { minute: "78'", text: "Substitution: Fresh legs coming on", type: 'sub' },
  { minute: "65'", text: "Yellow card shown after the challenge", type: 'card' },
  { minute: "45'", text: "Half-time: Intense first half comes to an end", type: 'comment' },
  { minute: "32'", text: "GOAL! Header from the corner kick!", type: 'goal' },
  { minute: "15'", text: "VAR review in progress...", type: 'var' },
];

export default function MatchStatsSection({ stats, commentary }: MatchStatsSectionProps) {
  const [expanded, setExpanded] = useState(true);
  const [tab, setTab] = useState<'stats' | 'commentary'>('stats');

  const displayStats = stats?.length ? stats : demoStats;
  const displayCommentary = commentary?.length ? commentary : demoCommentary;

  return (
    <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-all"
      >
        <span className="text-sm font-bold text-white">Match Details</span>
        <svg
          className={`w-4 h-4 text-zinc-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expanded && (
        <div className="px-5 pb-5">
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setTab('stats')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                tab === 'stats'
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10'
              }`}
            >
              Statistics
            </button>
            <button
              onClick={() => setTab('commentary')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                tab === 'commentary'
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10'
              }`}
            >
              Live Commentary
            </button>
          </div>

          {tab === 'stats' ? (
            <div className="space-y-3">
              {displayStats.map((stat, i) => {
                const homeNum = typeof stat.home === 'string' ? parseInt(stat.home) || 50 : stat.home;
                const awayNum = typeof stat.away === 'string' ? parseInt(stat.away) || 50 : stat.away;
                const total = homeNum + awayNum || 1;
                const homePct = (homeNum / total) * 100;
                const homeLeading = homeNum > awayNum;

                return (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-bold tabular-nums ${homeLeading ? 'text-violet-400' : 'text-zinc-400'}`}>
                        {stat.home}
                      </span>
                      <span className="text-zinc-500 font-medium">{stat.label}</span>
                      <span className={`font-bold tabular-nums ${!homeLeading ? 'text-emerald-400' : 'text-zinc-400'}`}>
                        {stat.away}
                      </span>
                    </div>
                    <div className="flex h-1.5 rounded-full overflow-hidden bg-zinc-800">
                      <div
                        className={`h-full rounded-l-full transition-all duration-500 ${homeLeading ? 'bg-violet-500' : 'bg-zinc-600'}`}
                        style={{ width: `${homePct}%` }}
                      />
                      <div
                        className={`h-full rounded-r-full transition-all duration-500 ${!homeLeading ? 'bg-emerald-500' : 'bg-zinc-600'}`}
                        style={{ width: `${100 - homePct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {displayCommentary.map((event, i) => (
                <div
                  key={i}
                  className={`flex gap-3 p-2.5 rounded-xl border ${eventColors[event.type] || eventColors.comment}`}
                >
                  <span className="text-sm shrink-0">{eventIcons[event.type] || '💬'}</span>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold opacity-70">{event.minute}</span>
                    <p className="text-xs font-medium mt-0.5">{event.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
