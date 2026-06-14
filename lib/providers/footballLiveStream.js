import { BaseProvider } from './base';
import { CONFIG } from '../config';

export class FootballLiveStreamProvider extends BaseProvider {
  constructor() {
    super('footballlivestream', 'Football Live Stream API');
  }

  async fetchMatches() {
    try {
      const allMatches = [];

      const liveRes = await fetch(
        `${CONFIG.rapidApi.liveStreamUrl}/matches?status=live&page=1`,
        {
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': CONFIG.rapidApi.key,
            'X-RapidAPI-Host': CONFIG.rapidApi.liveStreamHost,
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (liveRes.ok) {
        const liveData = await liveRes.json();
        if (liveData.matches) {
          allMatches.push(...liveData.matches.map((m, i) => this.normalizeMatch(m, i, 'live')));
        }
      }

      const upcomingRes = await fetch(
        `${CONFIG.rapidApi.liveStreamUrl}/matches?status=vs&page=1`,
        {
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': CONFIG.rapidApi.key,
            'X-RapidAPI-Host': CONFIG.rapidApi.liveStreamHost,
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (upcomingRes.ok) {
        const upcomingData = await upcomingRes.json();
        if (upcomingData.matches) {
          allMatches.push(...upcomingData.matches.map((m, i) => this.normalizeMatch(m, i, 'upcoming')));
        }
      }

      return allMatches.filter(Boolean);
    } catch (err) {
      console.error('FootballLiveStream fetch error:', err.message);
      return [];
    }
  }

  normalizeMatch(m, index, fallbackStatus) {
    try {
      const homeTeam = m.home_team_name || 'TBD';
      const awayTeam = m.away_team_name || 'TBD';
      const league = m.league_name || 'Football';
      const status = m.match_status === 'live' ? 'live' : m.match_status === 'finished' ? 'finished' : fallbackStatus;
      const timestamp = typeof m.match_time === 'string' ? parseInt(m.match_time) * 1000 : m.match_time * 1000;
      const matchDate = new Date(timestamp);
      const serverCount = m.servers?.length || 0;

      return {
        id: `fls_${m.home_team_name}_${m.away_team_name}_${index}`,
        title: `${homeTeam} vs ${awayTeam}`,
        homeTeam,
        awayTeam,
        score: {
          home: parseInt(m.homeTeamScore) || 0,
          away: parseInt(m.awayTeamScore) || 0,
        },
        status,
        league,
        time: status === 'live' ? "LIVE" : `${String(matchDate.getHours()).padStart(2, '0')}:${String(matchDate.getMinutes()).padStart(2, '0')}`,
        date: matchDate.toISOString().split('T')[0],
        timestamp,
        priority: status === 'live' ? 0 : 1,
        sources: status === 'live' && serverCount > 0 ? ['HD', 'SD'] : [],
        _homeLogo: m.home_team_logo || '',
        _awayLogo: m.away_team_logo || '',
        _leagueLogo: m.league_logo || '',
        _serverCount: serverCount,
      };
    } catch {
      return null;
    }
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    try {
      const statuses = ['live', 'vs'];
      const allMatches = [];

      for (const status of statuses) {
        try {
          const res = await fetch(
            `${CONFIG.rapidApi.liveStreamUrl}/matches?status=${status}&page=1`,
            {
              headers: {
                'Content-Type': 'application/json',
                'X-RapidAPI-Key': CONFIG.rapidApi.key,
                'X-RapidAPI-Host': CONFIG.rapidApi.liveStreamHost,
              },
              signal: AbortSignal.timeout(8000),
            }
          );
          if (res.ok) {
            const data = await res.json();
            if (data.matches) allMatches.push(...data.matches);
          }
        } catch {}
      }

      const match = allMatches.find(m =>
        m.home_team_name === homeTeam && m.away_team_name === awayTeam
      );

      if (!match?.servers) return [];

      return match.servers.map((s, i) => ({
        id: `fls_${matchId}_${i}`,
        url: s.url || '',
        quality: s.url?.includes('_lhd') || s.url?.includes('_hd') || s.url?.includes('_lhd') ? 'HD' : 'SD',
        source: 'FootballLiveStream',
        name: s.name || `Server ${i + 1}`,
        type: s.type || 'direct',
        headers: s.header || {},
      })).filter(s => s.url);
    } catch (err) {
      console.error('FootballLiveStream streams error:', err.message);
      return [];
    }
  }
}
