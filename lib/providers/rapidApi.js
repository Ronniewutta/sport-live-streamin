import { BaseProvider } from './base';
import { CONFIG } from '../config';

const LEAGUE_MAP = {
  'Premier League': 'Premier League',
  'La Liga': 'La Liga',
  'Bundesliga': 'Bundesliga',
  'Serie A': 'Serie A',
  'Ligue 1': 'Ligue 1',
  'Champions League': 'Champions League',
  'Europa League': 'Europa League',
  'MLS': 'MLS',
  'Primeira Liga': 'Primeira Liga',
  'Eredivisie': 'Eredivisie',
  'Super Lig': 'Super Lig',
  'BRI Liga 1': 'BRI Liga 1',
  'Saudi Pro League': 'Saudi Pro League',
};

function normalizeStatus(apiStatus) {
  if (!apiStatus) return 'upcoming';
  const s = String(apiStatus).toLowerCase();
  if (s.includes('live') || s.includes('1h') || s.includes('2h') || s.includes('ht') || s === 'in progress') return 'live';
  if (s.includes('finished') || s.includes('ft') || s.includes('ended')) return 'finished';
  return 'upcoming';
}

function normalizeLeague(apiLeague) {
  if (!apiLeague) return 'Other';
  for (const [key, val] of Object.entries(LEAGUE_MAP)) {
    if (apiLeague.toLowerCase().includes(key.toLowerCase())) return val;
  }
  return apiLeague;
}

export class RapidApiProvider extends BaseProvider {
  constructor() {
    super('rapidapi', 'RapidAPI Sports');
  }

  async fetchMatches() {
    try {
      const response = await fetch(
        `${CONFIG.rapidApi.baseUrl}/v2/?type=matches`,
        {
          headers: {
            'Content-Type': 'application/json',
            'x-rapidapi-host': CONFIG.rapidApi.host,
            'x-rapidapi-key': CONFIG.rapidApi.key,
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) {
        console.error(`RapidAPI matches fetch failed: ${response.status}`);
        return this.getFallbackMatches();
      }

      const data = await response.json();

      if (data.message && data.message.includes('not subscribed')) {
        console.error('RapidAPI subscription required. Using demo data.');
        return this.getFallbackMatches();
      }

      const matches = Array.isArray(data) ? data : (data.data || data.matches || data.results || []);

      if (!matches.length) {
        console.warn('No matches returned from API. Using demo data.');
        return this.getFallbackMatches();
      }

      return matches.map((m, i) => this.normalizeMatch(m, i)).filter(Boolean);
    } catch (err) {
      console.error('RapidAPI fetch error:', err.message);
      return this.getFallbackMatches();
    }
  }

  normalizeMatch(m, index) {
    try {
      const homeTeam = m.homeTeam || m.home_team || m.home || m.team1 || m.ht || 'TBD';
      const awayTeam = m.awayTeam || m.away_team || m.away || m.team2 || m.at || 'TBD';
      const league = normalizeLeague(m.league || m.tournament || m.competition || m.category || '');
      const status = normalizeStatus(m.status || m.state || m.matchStatus || '');
      const timestamp = m.timestamp || m.date || m.startTime || m.kickoff || Date.now();

      let homeScore = 0;
      let awayScore = 0;
      if (m.score) {
        if (typeof m.score === 'object') {
          homeScore = m.score.home || m.score.homeTeam || m.score.ht || 0;
          awayScore = m.score.away || m.score.awayTeam || m.score.at || 0;
        }
      } else {
        homeScore = m.homeScore || m.home_score || m.hs || 0;
        awayScore = m.awayScore || m.away_score || m.as || 0;
      }

      let matchTime = m.time || m.displayTime || m.minute || '';
      if (status === 'live' && !matchTime) matchTime = "1'";
      if (status === 'finished') matchTime = 'FT';
      if (status === 'upcoming') {
        const d = new Date(timestamp);
        matchTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      const id = m.id || m.matchId || m.match_id || `api_match_${index}`;

      return {
        id: String(id),
        title: `${homeTeam} vs ${awayTeam}`,
        homeTeam,
        awayTeam,
        score: { home: homeScore, away: awayScore },
        status,
        league,
        time: matchTime,
        date: new Date(timestamp).toISOString().split('T')[0],
        timestamp: typeof timestamp === 'number' && timestamp > 1e10 ? timestamp : new Date(timestamp).getTime(),
        priority: status === 'live' ? 0 : status === 'upcoming' ? 1 : 2,
        sources: status === 'live' ? ['HD', 'SD'] : [],
      };
    } catch {
      return null;
    }
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    try {
      const response = await fetch(
        `${CONFIG.rapidApi.baseUrl}/v2/?type=streams&matchId=${encodeURIComponent(matchId)}`,
        {
          headers: {
            'Content-Type': 'application/json',
            'x-rapidapi-host': CONFIG.rapidApi.host,
            'x-rapidapi-key': CONFIG.rapidApi.key,
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) throw new Error(`RapidAPI streams fetch failed: ${response.status}`);

      const data = await response.json();
      const streams = Array.isArray(data) ? data : (data.data || data.streams || data.results || []);

      return streams.map((s, i) => ({
        id: `rapid_${matchId}_${i}`,
        url: s.streamUrl || s.stream_url || s.url || s.link || s.embed || '',
        quality: s.quality || s.q || 'HD',
        source: s.source || s.provider || 'RapidAPI',
        name: s.name || `Server ${i + 1}`,
      })).filter(s => s.url);
    } catch (err) {
      console.error('RapidAPI streams error:', err.message);
      return [];
    }
  }

  getFallbackMatches() {
    const SAMPLE_TEAMS = [
      ['Manchester United', 'Liverpool'],
      ['Real Madrid', 'Barcelona'],
      ['Bayern Munich', 'Borussia Dortmund'],
      ['Juventus', 'AC Milan'],
      ['PSG', 'Marseille'],
      ['Arsenal', 'Chelsea'],
      ['Manchester City', 'Tottenham'],
      ['Inter Milan', 'Roma'],
      ['Benfica', 'Porto'],
      ['Ajax', 'PSV'],
      ['Galatasaray', 'Fenerbahce'],
      ['Persija Jakarta', 'Persib Bandung'],
      ['Al Nassr', 'Al Hilal'],
    ];

    const LEAGUES = Object.values(LEAGUE_MAP);
    const now = new Date();
    const matches = [];

    const shuffled = [...SAMPLE_TEAMS].sort(() => Math.random() - 0.5);
    const count = 12 + Math.floor(Math.random() * 8);

    for (let i = 0; i < count; i++) {
      const teams = shuffled[i % shuffled.length];
      const league = LEAGUES[Math.floor(Math.random() * LEAGUES.length)];
      const isLive = i < 5;
      const isPast = !isLive && i < 9;
      const hour = isLive ? now.getHours() : (isPast ? now.getHours() - 2 : now.getHours() + 3);
      const min = Math.floor(Math.random() * 60);

      const matchDate = new Date(now);
      matchDate.setHours(hour, min, 0, 0);
      matchDate.setDate(matchDate.getDate() + (isPast ? -1 : isLive ? 0 : Math.floor(i / 3)));

      matches.push({
        id: `fallback_${i + 1}`,
        title: `${teams[0]} vs ${teams[1]}`,
        homeTeam: teams[0],
        awayTeam: teams[1],
        score: isLive || isPast
          ? { home: Math.floor(Math.random() * 4), away: Math.floor(Math.random() * 4) }
          : { home: 0, away: 0 },
        status: isLive ? 'live' : isPast ? 'finished' : 'upcoming',
        league,
        time: `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`,
        date: matchDate.toISOString().split('T')[0],
        timestamp: matchDate.getTime(),
        priority: isLive ? 0 : 1,
        sources: isLive ? ['HD', 'SD'] : [],
      });
    }

    return matches;
  }
}
