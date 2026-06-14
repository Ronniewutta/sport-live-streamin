import { BaseProvider } from './base';

const BASE_URL = 'https://api.sportsrc.org';

export class SportSrcProvider extends BaseProvider {
  constructor() {
    super('sportsrc', 'SportSRC');
  }

  async fetchMatches() {
    try {
      const response = await fetch(
        `${BASE_URL}/?data=matches&category=football`,
        {
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) throw new Error(`SportSRC fetch failed: ${response.status}`);

      const data = await response.json();
      if (!data.success || !data.data) return [];

      const now = Date.now();

      return data.data.map((m, i) => {
        const homeTeam = m.teams?.home?.name || 'TBD';
        const awayTeam = m.teams?.away?.name || 'TBD';
        const matchDate = new Date(m.date);
        const diffHours = (m.date - now) / (1000 * 60 * 60);

        let status = 'upcoming';
        if (diffHours > -2 && diffHours < 2) status = 'live';
        else if (diffHours <= -2) status = 'finished';

        return {
          id: m.id,
          title: `${homeTeam} vs ${awayTeam}`,
          homeTeam,
          awayTeam,
          score: { home: 0, away: 0 },
          status,
          league: m.league || 'Football',
          time: `${String(matchDate.getHours()).padStart(2, '0')}:${String(matchDate.getMinutes()).padStart(2, '0')}`,
          date: matchDate.toISOString().split('T')[0],
          timestamp: m.date,
          priority: status === 'live' ? 0 : 1,
          sources: status === 'live' ? ['HD'] : [],
          _homeBadge: m.teams?.home?.badge || '',
          _awayBadge: m.teams?.away?.badge || '',
          _poster: m.poster || '',
        };
      });
    } catch (err) {
      console.error('SportSRC fetch error:', err.message);
      return [];
    }
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    try {
      const response = await fetch(
        `${BASE_URL}/?data=detail&id=${encodeURIComponent(matchId)}&category=football`,
        {
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) throw new Error(`SportSRC detail failed: ${response.status}`);

      const data = await response.json();
      if (!data.success || !data.data?.sources) return [];

      return data.data.sources.map((s, i) => ({
        id: `sportsrc_${matchId}_${i}`,
        url: s.embedUrl || '',
        quality: s.hd ? 'HD' : 'SD',
        source: 'SportSRC',
        name: s.language || `Server ${i + 1}`,
      })).filter(s => s.url);
    } catch (err) {
      console.error('SportSRC streams error:', err.message);
      return [];
    }
  }
}
