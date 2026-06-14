export interface MatchData {
  id: string;
  title: string;
  homeTeam: string;
  awayTeam: string;
  score: { home: number; away: number };
  status: 'live' | 'upcoming' | 'finished';
  league: string;
  time: string;
  date: string;
  timestamp: number;
  priority: number;
  sources: string[];
  streams?: StreamData[];
}

export interface StreamData {
  id: string;
  url: string;
  proxiedUrl?: string;
  quality: string;
  source: string;
  name: string;
}
