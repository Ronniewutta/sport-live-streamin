import { BaseProvider } from './base';

const API_BASE = 'https://api.watchfooty.st';
const TIMEOUT_MS = 5000;

function normalizeStatus(status) {
  if (!status) return 'upcoming';
  const s = String(status).toLowerCase();
  if (s === 'in' || s === 'live') return 'live';
  if (s === 'pre') return 'upcoming';
  if (s === 'post' || s === 'postponed' || s === 'cancelled') return 'finished';
  return 'upcoming';
}

export class WatchFootyProvider extends BaseProvider {
  constructor() {
    super('watchfooty', 'WatchFooty');
  }

  async fetchMatches() {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(`${API_BASE}/api/v1/matches/football`, {
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) return [];

      const data = await response.json();
      const matches = Array.isArray(data) ? data : [];

      return matches.map((m, i) => this.normalizeMatch(m, i)).filter(Boolean);
    } catch (err) {
      console.error('WatchFooty fetch error:', err.message);
      return [];
    }
  }

  normalizeMatch(m, index) {
    try {
      const homeTeam = m.teams?.home?.name || 'TBD';
      const awayTeam = m.teams?.away?.name || 'TBD';
      const league = m.league || 'Football';
      const status = normalizeStatus(m.status);
      const timestamp = m.timestamp ? new Date(m.timestamp).getTime() : Date.now();
      const streams = m.streams || [];

      const homeScore = Math.max(0, m.scores?.home ?? m.homeScore ?? 0);
      const awayScore = Math.max(0, m.scores?.away ?? m.awayScore ?? 0);

      let matchTime = m.currentMinute || '';
      if (status === 'live' && !matchTime) matchTime = 'LIVE';
      if (status === 'finished') matchTime = 'FT';
      if (status === 'upcoming') {
        const d = new Date(timestamp);
        matchTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      return {
        id: String(m.matchId || `wf_${index}`),
        title: m.title || `${homeTeam} vs ${awayTeam}`,
        homeTeam,
        awayTeam,
        score: { home: homeScore, away: awayScore },
        status,
        league,
        sport: 'football',
        time: matchTime,
        date: new Date(timestamp).toISOString().split('T')[0],
        timestamp,
        priority: status === 'live' ? 0 : status === 'upcoming' ? 1 : 2,
        sources: status === 'live' && streams.length > 0 ? ['HD', 'SD'] : [],
        _homeLogo: m.teams?.home?.logoUrl || '',
        _awayLogo: m.teams?.away?.logoUrl || '',
        _leagueLogo: m.leagueLogo || '',
        _poster: m.poster || '',
        _venue: m.venue || '',
        _streamCount: streams.length,
      };
    } catch {
      return null;
    }
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(`${API_BASE}/api/v1/match/${matchId}`, {
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) return [];

      const data = await response.json();
      const match = Array.isArray(data) ? data[0] : data;
      if (!match?.streams) return [];

      return match.streams.map((s, i) => ({
        id: `wf_${matchId}_${i}`,
        url: s.url || '',
        quality: s.quality ? String(s.quality).toUpperCase() : 'SD',
        source: 'WatchFooty',
        name: s.source || `Server ${i + 1}`,
      })).filter(s => s.url);
    } catch (err) {
      console.error('WatchFooty streams error:', err.message);
      return [];
    }
  }
}
