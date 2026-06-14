import { BaseProvider } from './base';

const MATCHES_API = 'https://streamed.pk/api/matches/football';
const STREAM_API = 'https://streamed.pk/api/stream';
const TIMEOUT_MS = 5000;
const SHORT_TIMEOUT = 3000;

export class StreamedPkProvider extends BaseProvider {
  constructor() {
    super('streamedpk', 'Streamed.pk');
  }

  async fetchMatches() {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(MATCHES_API, {
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) return [];

      const data = await response.json();
      const matches = Array.isArray(data) ? data : [];

      return matches.map((m, i) => this.normalizeMatch(m, i)).filter(Boolean);
    } catch (err) {
      console.error('Streamed.pk fetch error:', err.message);
      return [];
    }
  }

  normalizeMatch(m, index) {
    try {
      const homeTeam = m.teams?.home?.name || 'TBD';
      const awayTeam = m.teams?.away?.name || 'TBD';
      const league = m.category || m.title?.split(' - ')?.[1] || 'Football';
      const sources = m.sources || [];

      let status = 'upcoming';
      if (m.date) {
        const now = Date.now();
        const matchTime = typeof m.date === 'number' ? m.date * 1000 : new Date(m.date).getTime();
        const diffHours = (now - matchTime) / (1000 * 60 * 60);
        if (diffHours >= -1 && diffHours < 2) status = 'live';
        else if (diffHours >= 2) status = 'finished';
      }

      let timestamp = typeof m.date === 'number' ? m.date * 1000 : new Date(m.date || Date.now()).getTime();
      if (isNaN(timestamp)) timestamp = Date.now();

      let matchTime = '';
      if (status === 'live') matchTime = 'LIVE';
      else if (status === 'finished') matchTime = 'FT';
      else {
        const d = new Date(timestamp);
        matchTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      return {
        id: String(m.id || `spk_${index}`),
        title: m.title || `${homeTeam} vs ${awayTeam}`,
        homeTeam,
        awayTeam,
        score: { home: 0, away: 0 },
        status,
        league,
        sport: 'football',
        time: matchTime,
        date: new Date(timestamp).toISOString().split('T')[0],
        timestamp,
        priority: status === 'live' ? 0 : 1,
        sources: status === 'live' && sources.length > 0 ? ['HD', 'SD'] : [],
        _homeLogo: m.teams?.home?.logo || m.teams?.home?.logoUrl || '',
        _awayLogo: m.teams?.away?.logo || m.teams?.away?.logoUrl || '',
        _leagueLogo: m.league_logo || m.leagueLogo || '',
        _sourceCount: sources.length,
      };
    } catch {
      return null;
    }
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(MATCHES_API, {
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) return [];

      const data = await response.json();
      const matches = Array.isArray(data) ? data : [];

      const channels = [];

      for (const m of matches) {
        const mHome = m.teams?.home?.name || '';
        const mAway = m.teams?.away?.name || '';
        const mTitle = `${mHome} vs ${mAway}`;

        if (this.teamsMatch(matchTitle, mTitle)) {
          const sources = m.sources || [];
          const streamTasks = sources.map(async (src) => {
            try {
              const ctrl = new AbortController();
              const t = setTimeout(() => ctrl.abort(), SHORT_TIMEOUT);
              const res = await fetch(`${STREAM_API}/${src.source}/${src.id}`, {
                headers: { 'Content-Type': 'application/json' },
                signal: ctrl.signal,
              });
              clearTimeout(t);

              if (!res.ok) return [];
              const streamData = await res.json();

              if (Array.isArray(streamData)) {
                return streamData.map((s) => ({
                  url: s.embedUrl || s.url || '',
                  quality: s.hd ? 'HD' : 'SD',
                }));
              }
              if (streamData?.url || streamData?.embedUrl) {
                return [{
                  url: streamData.url || streamData.embedUrl,
                  quality: 'HD',
                }];
              }
              return [];
            } catch {
              return [];
            }
          });

          const results = await Promise.allSettled(streamTasks);
          for (const r of results) {
            if (r.status === 'fulfilled') {
              for (const s of r.value) {
                if (s.url) {
                  channels.push({
                    id: `spk_${matchId}_${channels.length}`,
                    url: s.url,
                    quality: s.quality || 'HD',
                    source: 'Streamed.pk',
                    name: `Server ${channels.length + 1}`,
                  });
                }
              }
            }
          }
        }
      }

      return channels;
    } catch (err) {
      console.error('Streamed.pk streams error:', err.message);
      return [];
    }
  }

  teamsMatch(title1, title2) {
    const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    const t1 = normalize(title1);
    const t2 = normalize(title2);
    return t1.includes(t2) || t2.includes(t1);
  }
}
