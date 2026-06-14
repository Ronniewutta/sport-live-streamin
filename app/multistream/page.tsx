"use client";

import { useState, useEffect, useCallback } from 'react';
import StreamPlayer from '@/components/StreamPlayer';
import { LiveMatchSkeleton } from '@/components/Skeleton';

export default function MultistreamPage() {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeStreams, setActiveStreams] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/matches').then(r => r.json())
      .then((data: any) => {
        setMatches(data.filter((m: any) => m.status === 'live' || m.sources?.length > 0) || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const addStream = useCallback((match: any) => {
    setActiveStreams((prev: any[]) => {
      if (prev.length >= 4) return prev;
      if (prev.find((s: any) => s.id === match.id)) return prev;
      fetch(`/api/streams/${match.id}`).then((r: any) => r.json()).then((result: any) => {
        setActiveStreams((p: any[]) => p.map((s: any) =>
          s.id === match.id ? { ...s, channels: result.channels || [], loaded: true } : s
        ));
      });
      return [...prev, { id: match.id, title: match.title, channels: [], loaded: false, match }];
    });
  }, []);

  const removeStream = useCallback((id: string) => {
    setActiveStreams((prev: any[]) => prev.filter((s: any) => s.id !== id));
  }, []);

  const getGridClass = () => {
    const count = activeStreams.length;
    if (count <= 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 md:grid-cols-2';
    return 'grid-cols-1 md:grid-cols-2';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
          Multi-View <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Arena</span>
        </h1>
        <p className="text-zinc-500 text-sm">Stream up to 4 matches simultaneously</p>
      </div>

      {activeStreams.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="w-2 h-2 rounded-full bg-violet-500" />
          <span>{activeStreams.length}/4 streams active</span>
        </div>
      )}

      <div className={`grid gap-4 ${getGridClass()}`}>
        {activeStreams.length === 0 ? (
          <div className="bg-white/5 border border-dashed border-white/10 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zinc-800/50 flex items-center justify-center">
              <svg className="w-8 h-8 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </div>
            <p className="text-zinc-500 text-sm mb-1">No streams added</p>
            <p className="text-zinc-600 text-xs">Select live matches below to add them to the arena</p>
          </div>
        ) : (
          activeStreams.map(stream => (
            <div key={stream.id} className="relative bg-white/5 dark:bg-zinc-900/80 border border-white/10 dark:border-zinc-800/60 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2 bg-zinc-900/80 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-bold text-white truncate max-w-[200px]">{stream.title}</span>
                </div>
                <button
                  onClick={() => removeStream(stream.id)}
                  className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-zinc-500 hover:text-red-400 hover:bg-red-500/10 text-xs transition-all"
                >
                  ✕
                </button>
              </div>
              {stream.loaded ? (
                <StreamPlayer channels={stream.channels} matchTitle={stream.title} />
              ) : (
                <div className="aspect-video bg-zinc-900 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {activeStreams.length < 4 && (
        <div>
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white mb-3">Add Live Matches</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {loading ? (
              [1,2,3].map((i: number) => <LiveMatchSkeleton key={i} />)
            ) : matches.length === 0 ? (
              <p className="text-zinc-500 text-sm col-span-full text-center py-8">No live matches available</p>
            ) : (
              matches.slice(0, 6).map((m: any) => {
                const isAdded = activeStreams.find((s: any) => s.id === m.id);
                return (
                  <button
                    key={m.id}
                    onClick={() => addStream(m)}
                    disabled={isAdded}
                    className="bg-white/5 dark:bg-zinc-900/80 border border-white/10 dark:border-zinc-800/60 rounded-xl p-3 text-left hover:bg-white/10 dark:hover:bg-zinc-800/80 hover:border-violet-500/30 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-all"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-zinc-900 dark:text-white truncate max-w-[120px]">{m.homeTeam}</span>
                      <span className="text-xs font-bold text-red-400 shrink-0">{m.score.home}-{m.score.away}</span>
                      <span className="text-sm font-medium text-zinc-900 dark:text-white truncate max-w-[120px]">{m.awayTeam}</span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-[10px] text-red-400 font-medium uppercase tracking-wider">LIVE</span>
                      </div>
                      {isAdded ? (
                        <span className="text-[10px] text-violet-400 font-medium">Added ✓</span>
                      ) : (
                        <span className="text-[10px] text-zinc-500 font-medium">Click to add</span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
