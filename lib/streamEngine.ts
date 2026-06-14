import crypto from 'crypto';
import { CONFIG } from './config';
import { getCacheManager } from './cache/cacheManager';
import { RapidApiProvider } from './providers/rapidApi';
import { SportSrcProvider } from './providers/sportSrc';
import { FootballLiveStreamProvider } from './providers/footballLiveStream';
import { SportStreamingApiProvider } from './providers/sportStreamingApi';
import { WatchFootyProvider } from './providers/watchFooty';
import { CdnLiveProvider } from './providers/cdnLive';
import { StreamedPkProvider } from './providers/streamedPk';

const SECRET_KEY = CONFIG.streamSecret;

const providers = [
  new FootballLiveStreamProvider(),
  new RapidApiProvider(),
  new SportSrcProvider(),
  new SportStreamingApiProvider(),
  new WatchFootyProvider(),
  new CdnLiveProvider(),
  new StreamedPkProvider(),
];

export function getStreamRedirectUrl(originalUrl: string): string {
  const encoded = Buffer.from(originalUrl).toString('base64url');
  const expires = Date.now() + 4 * 60 * 60 * 1000;
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(`${encoded}:${expires}`)
    .digest('hex');
  return `/api/stream-redirect?u=${encoded}&expires=${expires}&sig=${signature}`;
}

export async function getMatches(): Promise<any[]> {
  const cache = getCacheManager();
  return cache.swr('all_matches', async () => {
    const results = await Promise.allSettled(
      providers.map(p => p.fetchMatches())
    );
    const all: any[] = [];
    for (const r of results) {
      if (r.status === 'fulfilled') all.push(...r.value);
    }

    const matchMap = new Map();
    for (const m of all) {
      const key = `${m.homeTeam}_vs_${m.awayTeam}`;
      if (!matchMap.has(key)) {
        matchMap.set(key, m);
      } else {
        const existing = matchMap.get(key);
        if (m.sources?.length > (existing.sources?.length || 0)) {
          matchMap.set(key, m);
        }
      }
    }
    return Array.from(matchMap.values());
  }, CONFIG.cacheTTL);
}

export async function getLiveMatches(): Promise<any[]> {
  const matches = await getMatches();
  return matches.filter(m => m.status === 'live');
}

export async function getMatchesBySport(sport: string): Promise<any[]> {
  const matches = await getMatches();
  return matches.filter(m => m.sport === sport || (!m.sport && sport === 'football'));
}

export async function resolveAllStreams(
  matchTitle: string,
  matchId: string,
  homeTeam: string,
  awayTeam: string
): Promise<{ url: string; proxiedUrl: string; channels: any[]; serverCount: number }> {
  const cache = getCacheManager();
  const cacheKey = `streams_${matchId}`;

  return cache.swr(cacheKey, async () => {
    const resolveTasks = providers.map(async provider => {
      try {
        return await provider.resolveStreams(matchTitle, homeTeam, awayTeam, matchId);
      } catch {
        return [];
      }
    });

    const results = await Promise.allSettled(resolveTasks);
    const allServers: any[] = [];

    for (const r of results) {
      if (r.status === 'fulfilled') allServers.push(...r.value);
    }

    if (allServers.length === 0) {
      allServers.push(
        { id: 'default_hd', url: '', quality: 'HD', source: 'Auto', name: 'Server 1' },
        { id: 'default_sd', url: '', quality: 'SD', source: 'Auto', name: 'Server 2' },
      );
    }

    const qualityOrder: Record<string, number> = { 'FHD': 0, 'HD': 0, '1080p': 0, '720p': 1, 'SD': 2 };
    allServers.sort((a, b) =>
      (qualityOrder[a.quality || 'SD'] ?? 2) - (qualityOrder[b.quality || 'SD'] ?? 2)
    );

    const seenUrls = new Set<string>();
    const uniqueServers: any[] = [];
    let serverIndex = 1;

    for (const server of allServers) {
      if (!seenUrls.has(server.url)) {
        seenUrls.add(server.url);
        uniqueServers.push({
          ...server,
          name: `Server ${serverIndex++}`,
          proxiedUrl: getStreamRedirectUrl(server.url),
        });
      }
    }

    return {
      url: uniqueServers[0].url,
      proxiedUrl: uniqueServers[0].proxiedUrl || getStreamRedirectUrl(uniqueServers[0].url),
      channels: uniqueServers,
      serverCount: uniqueServers.length,
    };
  }, CONFIG.cacheTTL);
}
