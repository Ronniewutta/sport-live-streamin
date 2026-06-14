import StreamPlayer from '@/components/StreamPlayer';
import MatchStatsSection from '@/components/MatchStatsSection';
import TeamBadge from '@/components/TeamBadge';
import { getMatches, resolveAllStreams } from '@/lib/streamEngine';
import { getTeamDisplay } from '@/lib/teamUtils';
import { notFound } from 'next/navigation';

export const revalidate = 10;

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

export default async function WatchPage({ params }: { params: Promise<{ matchId: string }> }) {
  const { matchId } = await params;
  const matches = await getMatches();
  const match = matches.find((m: any) => m.id === decodeURIComponent(matchId)) || matches.find((m: any) => m.id === matchId);

  if (!match) notFound();

  let streamResult: any;
  try {
    streamResult = await resolveAllStreams(match.title, match.id, match.homeTeam, match.awayTeam);
  } catch {
    streamResult = { channels: [], url: '', proxiedUrl: '', serverCount: 0 };
  }

  const homeTeam = getTeamDisplay(match, 'home');
  const awayTeam = getTeamDisplay(match, 'away');
  const sport = match.sport || 'football';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <a href="/" className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 active:scale-95 transition-all">
          ← Back
        </a>
        <div className="flex items-center gap-3">
          <TeamBadge team={homeTeam} size="md" />
          <div>
            <h1 className="text-2xl font-black text-zinc-900 dark:text-white">{match.homeTeam} vs {match.awayTeam}</h1>
            <p className="text-xs text-zinc-500">{sportIcons[sport] || '🏅'} {match.league} — {match.status === 'live' ? '🔴 LIVE' : match.status.toUpperCase()}</p>
          </div>
        </div>
      </div>

      <StreamPlayer channels={streamResult.channels} matchTitle={match.title} />

      <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
        <div className="flex items-center justify-center gap-12 py-4">
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <TeamBadge team={homeTeam} size="xl" />
            </div>
            <p className="text-zinc-900 dark:text-white font-bold text-sm">{match.homeTeam}</p>
          </div>
          <div className="text-center">
            <div className={`text-5xl font-black tabular-nums ${match.status === 'live' ? 'text-red-400' : 'text-zinc-900 dark:text-white'}`}>
              {match.score.home} - {match.score.away}
            </div>
            <p className="text-zinc-500 text-xs mt-1">{match.time}</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <TeamBadge team={awayTeam} size="xl" />
            </div>
            <p className="text-zinc-900 dark:text-white font-bold text-sm">{match.awayTeam}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white mb-3">Match Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500">League</span>
              <span className="text-zinc-300 dark:text-zinc-300 font-medium">{match.league}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Status</span>
              <span className={`font-medium ${match.status === 'live' ? 'text-red-400' : 'text-zinc-300 dark:text-zinc-300'}`}>
                {match.status.toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Time</span>
              <span className="text-zinc-300 dark:text-zinc-300 font-medium">{match.date} {match.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Score</span>
              <span className="text-zinc-300 dark:text-zinc-300 font-medium">{match.score.home} - {match.score.away}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white mb-3">Available Streams ({streamResult.serverCount})</h3>
          {streamResult.channels.length > 0 ? (
            <div className="space-y-2">
              {streamResult.channels.map((ch: any) => (
                <div key={ch.id} className="flex items-center justify-between px-3 py-2 bg-white/5 rounded-lg">
                  <span className="text-sm text-zinc-300 dark:text-zinc-300">{ch.name}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-violet-600/20 text-violet-400">{ch.quality}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-500">No streams available</p>
          )}
        </div>
      </div>

      <MatchStatsSection />
    </div>
  );
}
