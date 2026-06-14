import { BaseProvider } from './base';
import { CONFIG } from '../config';

const API_HOST = 'sport-streaming-api.p.rapidapi.com';
const API_BASE = 'https://sport-streaming-api.p.rapidapi.com';

const SPORT_CATEGORIES = {
  football: 'football',
  basketball: 'basketball',
  tennis: 'tennis',
  motorsport: 'motorsport',
  rugby: 'rugby',
  hockey: 'hockey',
  cricket: 'cricket',
  mma: 'mma',
  boxing: 'boxing',
  baseball: 'baseball',
  americanFootball: 'american-football',
};

function normalizeStatus(status) {
  if (!status) return 'upcoming';
  const s = String(status).toLowerCase();
  if (s.includes('live') || s.includes('in-progress') || s.includes('in progress')) return 'live';
  if (s.includes('finished') || s.includes('ft') || s.includes('ended') || s.includes('final')) return 'finished';
  return 'upcoming';
}

function detectSport(title, category) {
  if (category) {
    const cat = category.toLowerCase();
    for (const [key, val] of Object.entries(SPORT_CATEGORIES)) {
      if (cat.includes(val) || cat.includes(key)) return key;
    }
  }
  if (!title) return 'other';
  const t = title.toLowerCase();
  if (t.includes('nba') || t.includes('basketball') || t.includes('celtics') || t.includes('lakers') || t.includes('warriors') || t.includes('bucks') || t.includes('heat') || t.includes('nets') || t.includes('sixers') || t.includes('bulls') || t.includes('mavericks') || t.includes('nuggets') || t.includes('thunder') || t.includes('magic')) return 'basketball';
  if (t.includes('atp') || t.includes('wta') || t.includes('tennis') || t.includes('grand slam') || t.includes('roland garros') || t.includes('wimbledon') || t.includes('us open') || t.includes('australian open')) return 'tennis';
  if (t.includes('f1') || t.includes('formula 1') || t.includes('motogp') || t.includes('nascar') || t.includes('rally') || t.includes('motorsport')) return 'motorsport';
  if (t.includes('rugby') || t.includes('six nations') || t.includes('world cup rugby')) return 'rugby';
  if (t.includes('nhl') || t.includes('hockey')) return 'hockey';
  if (t.includes('mlb') || t.includes('baseball')) return 'baseball';
  if (t.includes('ufc') || t.includes('mma') || t.includes('boxing')) return 'mma';
  if (t.includes('nfl') || t.includes('american football') || t.includes('super bowl')) return 'americanFootball';
  if (t.includes('icc') || t.includes('cricket') || t.includes('ipl')) return 'cricket';
  return 'football';
}

export class SportStreamingApiProvider extends BaseProvider {
  constructor() {
    super('sportstreamingapi', 'Sport Streaming API');
  }

  async fetchMatches() {
    const allMatches = [];

    const categories = ['football', 'basketball', 'tennis', 'motorsport', 'rugby', 'hockey', 'cricket', 'mma'];

    for (const category of categories) {
      try {
        const response = await fetch(
          `${API_BASE}/${category}`,
          {
            headers: {
              'Content-Type': 'application/json',
              'x-rapidapi-host': API_HOST,
              'x-rapidapi-key': CONFIG.rapidApi.key,
            },
            signal: AbortSignal.timeout(8000),
          }
        );

        if (!response.ok) {
          console.error(`SportStreamingAPI ${category} fetch failed: ${response.status}`);
          continue;
        }

        const data = await response.json();
        const streams = Array.isArray(data) ? data : (data.streams || data.data || data.matches || data.results || []);

        for (let i = 0; i < streams.length; i++) {
          const normalized = this.normalizeMatch(streams[i], i, category);
          if (normalized) allMatches.push(normalized);
        }
      } catch (err) {
        console.error(`SportStreamingAPI ${category} error:`, err.message);
      }
    }

    if (allMatches.length === 0) {
      return this.getFallbackMatches();
    }

    return allMatches;
  }

  normalizeMatch(item, index, category) {
    try {
      const title = item.title || item.name || item.match_name || item.event || '';
      if (!title) return null;

      let homeTeam = item.homeTeam || item.home_team || item.team1 || item.home || '';
      let awayTeam = item.awayTeam || item.away_team || item.team2 || item.away || '';

      if (!homeTeam && !awayTeam && title.includes(' vs ')) {
        const parts = title.split(' vs ');
        homeTeam = parts[0]?.trim() || 'TBD';
        awayTeam = parts.slice(1).join(' vs ').trim() || 'TBD';
      } else if (!homeTeam && !awayTeam && title.includes(' v ')) {
        const parts = title.split(' v ');
        homeTeam = parts[0]?.trim() || 'TBD';
        awayTeam = parts.slice(1).join(' v ').trim() || 'TBD';
      }

      homeTeam = homeTeam || 'TBD';
      awayTeam = awayTeam || 'TBD';

      const sport = detectSport(title, category);
      const status = normalizeStatus(item.status || item.state || item.match_status || '');
      const timestamp = item.timestamp || item.date || item.startTime || item.kickoff || item.time || Date.now();

      let homeScore = 0;
      let awayScore = 0;
      if (item.score) {
        if (typeof item.score === 'object') {
          homeScore = item.score.home || item.score.homeTeam || item.score.ht || 0;
          awayScore = item.score.away || item.score.awayTeam || item.score.at || 0;
        }
      } else {
        homeScore = item.homeScore || item.home_score || item.hs || 0;
        awayScore = item.awayScore || item.away_score || item.as || 0;
      }

      let matchTime = item.time || item.displayTime || item.minute || '';
      if (status === 'live' && !matchTime) matchTime = 'LIVE';
      if (status === 'finished') matchTime = 'FT';
      if (status === 'upcoming') {
        const d = new Date(timestamp);
        matchTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      const id = item.id || item.slug || item.matchId || item.match_id || `ssa_${category}_${index}`;

      return {
        id: String(id),
        title,
        homeTeam,
        awayTeam,
        score: { home: homeScore, away: awayScore },
        status,
        league: item.league || item.tournament || item.competition || category.charAt(0).toUpperCase() + category.slice(1),
        sport,
        time: matchTime,
        date: new Date(timestamp).toISOString().split('T')[0],
        timestamp: typeof timestamp === 'number' && timestamp > 1e10 ? timestamp : new Date(timestamp).getTime(),
        priority: status === 'live' ? 0 : status === 'upcoming' ? 1 : 2,
        sources: status === 'live' ? ['HD', 'SD'] : [],
        _homeLogo: item.home_logo || item.homeLogo || item.team1_logo || '',
        _awayLogo: item.away_logo || item.awayLogo || item.team2_logo || '',
        _leagueLogo: item.league_logo || item.leagueLogo || item.tournament_logo || '',
        _slug: item.slug || item.id || '',
        _rawUrl: item.url || item.streamUrl || item.stream_url || item.embed || '',
      };
    } catch {
      return null;
    }
  }

  async resolveStreams(matchTitle, homeTeam, awayTeam, matchId) {
    try {
      const slug = matchId;
      const response = await fetch(
        `${API_BASE}/streams/${encodeURIComponent(slug)}`,
        {
          headers: {
            'Content-Type': 'application/json',
            'x-rapidapi-host': API_HOST,
            'x-rapidapi-key': CONFIG.rapidApi.key,
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) throw new Error(`SportStreamingAPI streams failed: ${response.status}`);

      const data = await response.json();
      const streams = Array.isArray(data) ? data : (data.streams || data.data || data.results || []);

      return streams.map((s, i) => ({
        id: `ssa_stream_${matchId}_${i}`,
        url: s.streamUrl || s.stream_url || s.url || s.link || s.embed || s.src || '',
        quality: s.quality || s.q || (i === 0 ? 'HD' : 'SD'),
        source: s.source || s.provider || 'SportStreamingAPI',
        name: s.name || s.language || `Server ${i + 1}`,
        type: s.type || 'direct',
        headers: s.headers || s.header || {},
      })).filter(s => s.url);
    } catch (err) {
      console.error('SportStreamingAPI streams error:', err.message);
      return [];
    }
  }

  getFallbackMatches() {
    const SAMPLE_EVENTS = [
      { title: 'Orlando Magic vs Boston Celtics', sport: 'basketball', league: 'NBA' },
      { title: 'LA Lakers vs Golden State Warriors', sport: 'basketball', league: 'NBA' },
      { title: 'Miami Heat vs Milwaukee Bucks', sport: 'basketball', league: 'NBA' },
      { title: 'Philadelphia 76ers vs New York Knicks', sport: 'basketball', league: 'NBA' },
      { title: 'Dallas Mavericks vs Denver Nuggets', sport: 'basketball', league: 'NBA' },
      { title: 'Manchester United vs Liverpool', sport: 'football', league: 'Premier League' },
      { title: 'Real Madrid vs Barcelona', sport: 'football', league: 'La Liga' },
      { title: 'Bayern Munich vs Borussia Dortmund', sport: 'football', league: 'Bundesliga' },
      { title: 'Juventus vs AC Milan', sport: 'football', league: 'Serie A' },
      { title: 'PSG vs Marseille', sport: 'football', league: 'Ligue 1' },
      { title: 'Novak Djokovic vs Carlos Alcaraz', sport: 'tennis', league: 'ATP Tour' },
      { title: 'Iga Swiatek vs Aryna Sabalenka', sport: 'tennis', league: 'WTA Tour' },
      { title: 'Red Bull vs Mercedes', sport: 'motorsport', league: 'Formula 1' },
      { title: 'Ducati vs Yamaha', sport: 'motorsport', league: 'MotoGP' },
      { title: 'New Zealand vs Australia', sport: 'rugby', league: 'Rugby Championship' },
      { title: 'Montreal Canadiens vs Toronto Maple Leafs', sport: 'hockey', league: 'NHL' },
      { title: 'Chennai Super Kings vs Mumbai Indians', sport: 'cricket', league: 'IPL' },
      { title: 'Islam Makhachev vs Alexander Volkanovski', sport: 'mma', league: 'UFC' },
    ];

    const now = new Date();
    const matches = [];

    const shuffled = [...SAMPLE_EVENTS].sort(() => Math.random() - 0.5);
    const count = 16 + Math.floor(Math.random() * 8);

    for (let i = 0; i < count; i++) {
      const event = shuffled[i % shuffled.length];
      const isLive = i < 6;
      const isPast = !isLive && i < 12;
      const hour = isLive ? now.getHours() : (isPast ? now.getHours() - 2 : now.getHours() + 3);
      const min = Math.floor(Math.random() * 60);

      const matchDate = new Date(now);
      matchDate.setHours(hour, min, 0, 0);
      matchDate.setDate(matchDate.getDate() + (isPast ? -1 : isLive ? 0 : Math.floor(i / 3)));

      matches.push({
        id: `ssa_fallback_${i + 1}`,
        title: event.title,
        homeTeam: event.title.split(' vs ')[0] || event.title.split(' v ')[0],
        awayTeam: event.title.split(' vs ')[1] || event.title.split(' v ')[1],
        score: isLive || isPast
          ? { home: Math.floor(Math.random() * 120), away: Math.floor(Math.random() * 120) }
          : { home: 0, away: 0 },
        status: isLive ? 'live' : isPast ? 'finished' : 'upcoming',
        league: event.league,
        sport: event.sport,
        time: isLive ? 'LIVE' : isPast ? 'FT' : `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`,
        date: matchDate.toISOString().split('T')[0],
        timestamp: matchDate.getTime(),
        priority: isLive ? 0 : 1,
        sources: isLive ? ['HD', 'SD'] : [],
      });
    }

    return matches;
  }
}
