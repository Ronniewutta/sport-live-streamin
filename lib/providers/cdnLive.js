import { BaseProvider } from './base';

const API_URL = 'https://api.cdnlivetv.tv/api/v1/events/sports/?user=cdnlivetv&plan=free';
const TIMEOUT_MS = 5000;

export class CdnLiveProvider extends BaseProvider {
  constructor() {
    super('cdnlive', 'CDNLiveTV');
  }

  async fetchMatches() {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(API_URL, {
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) return [];

      const data = await response.json();
      const sportsData = data?.['cdn-live-tv'] || {};
      const events = sportsData['Soccer'] || sportsData['Football'] || [];

      if (!Array.isArray(events)) return [];

      return events.map((m, i) => this.normalizeMatch(m, i)).filter(Boolean);
    } catch (err) {
      console.error('CDNLive fetch error:', err.message);
      return [];
    }
  }

  normalizeMatch(m, index) {
    try {
      const homeTeam = m.homeTeam || 'TBD';
      const awayTeam = m.awayTeam || 'TBD';
      const league = m.tournament || 'Football';
      const channels = m.channels || [];
      const hasChannels = channels.length > 0;

      let status = 'upcoming';
      if (m.status) {
        const s = String(m.status).toLowerCase();
        if (s === 'live' || s === 'in') status = 'live';
        else if (s === 'finished' || s === 'ft') status = 'finished';
      }

      let timestamp = Date.now();
      if (m.start) {
        const parsed = new Date(m.start).getTime();
        if (!isNaN(parsed)) timestamp = parsed;
      }

      let matchTime = '';
      if (status === 'live') matchTime = 'LIVE';
      else if (status === 'finished') matchTime = 'FT';
      else {
        const d = new Date(timestamp);
        matchTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      return {
        id: m.gameID || `cdn_${index}`,
        title: `${homeTeam} vs ${awayTeam}`,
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
        sources: status === 'live' && hasChannels ? ['HD'] : [],
        _homeLogo: m.home_team_logo || m.homeLogo || '',
        _awayLogo: m.away_team_logo || m.awayLogo || '',
        _leagueLogo: m.league_logo || m.leagueLogo || '',
        _country: m.country || '',
        _channelCount: channels.length,
      };
    } catch {
      return null;
    }
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(API_URL, {
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) return [];

      const data = await response.json();
      const sportsData = data?.['cdn-live-tv'] || {};
      const events = sportsData['Soccer'] || sportsData['Football'] || [];

      if (!Array.isArray(events)) return [];

      const channels = [];
      for (const event of events) {
        const eventTitle = `${event.homeTeam || ''} vs ${event.awayTeam || ''}`;
        if (this.teamsMatch(matchTitle, eventTitle)) {
          const eventChannels = event.channels || [];
          eventChannels.forEach((ch, i) => {
            if (ch.url) {
              channels.push({
                id: `cdn_${matchId}_${i}`,
                url: ch.url,
                quality: 'HD',
                source: 'CDNLiveTV',
                name: ch.channel_name || `Server ${i + 1}`,
              });
            }
          });
        }
      }

      return channels;
    } catch (err) {
      console.error('CDNLive streams error:', err.message);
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
