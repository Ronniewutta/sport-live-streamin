export default function ApiHubPage() {
  const endpoints = [
    {
      method: 'GET',
      path: '/api/matches',
      description: 'Returns all aggregated matches sorted by status (live first) and priority',
      response: '{ matches: MatchData[] }',
    },
    {
      method: 'GET',
      path: '/api/streams/[matchId]',
      description: 'Resolves stream channels for a specific match via all providers',
      response: '{ url, proxiedUrl, channels: StreamData[], serverCount }',
    },
    {
      method: 'GET',
      path: '/api/stream-redirect',
      description: 'HMAC-signed proxy redirect to upstream stream URLs',
      params: 'u (base64url), expires (timestamp), sig (HMAC-SHA256)',
      response: '302 Redirect to stream URL',
    },
  ];

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center space-y-3">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
          API <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Developer Hub</span>
        </h1>
        <p className="text-zinc-500 text-sm">REST API endpoints for match data and stream resolution</p>
      </div>

      <div className="space-y-4">
        {endpoints.map((ep, i) => (
          <div key={i} className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                ep.method === 'GET' ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' : 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
              }`}>
                {ep.method}
              </span>
              <code className="text-sm font-mono text-violet-400 font-bold">{ep.path}</code>
            </div>
            <p className="text-sm text-zinc-400 mb-3">{ep.description}</p>
            {ep.params && (
              <div className="mb-2">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Params:</span>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">{ep.params}</p>
              </div>
            )}
            <div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Response:</span>
              <pre className="text-xs text-zinc-400 font-mono mt-1 p-3 rounded-xl bg-black/30 border border-white/5 overflow-x-auto">
                {ep.response}
              </pre>
            </div>
          </div>
        ))}

        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Data Types</h2>
          <pre className="text-xs text-zinc-400 font-mono p-4 rounded-xl bg-black/30 border border-white/5 overflow-x-auto leading-relaxed">
{`interface MatchData {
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
}

interface StreamData {
  id: string;
  url: string;
  proxiedUrl?: string;
  quality: string;   // 'FHD' | 'HD' | 'SD'
  source: string;
  name: string;
}`}
          </pre>
        </div>

        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Architecture</h2>
          <div className="space-y-2 text-sm text-zinc-400">
            <p><span className="text-violet-400 font-bold">Provider System:</span> Modular streaming providers with failover</p>
            <p><span className="text-violet-400 font-bold">Cache:</span> In-memory SWR with configurable TTL</p>
            <p><span className="text-violet-400 font-bold">Security:</span> HMAC-SHA256 signed stream redirect URLs</p>
            <p><span className="text-violet-400 font-bold">Quality:</span> Automatic quality sorting (FHD → HD → SD)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
