export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.3)]">
          <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(0 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
          </svg>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
          About <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Football Live</span>
        </h1>
        <p className="text-zinc-500 text-sm">Premium live football streaming platform</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">What is Football Live?</h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Football Live is a premium live football streaming aggregator that brings together matches from leagues around the world. 
            We provide real-time scores, multiple stream sources, and a beautiful glassmorphic interface designed for the best viewing experience.
          </p>
        </div>

        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Features</h2>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Live match streaming with multiple server options
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Real-time score updates and live minute tracking
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Match statistics and live commentary
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Multi-view mode - watch up to 4 matches simultaneously
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Favorite teams tracking
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Dark/Light theme toggle
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Mobile-optimized responsive design
            </li>
            <li className="flex items-center gap-2">
              <span className="text-violet-400">✓</span> Ad-shield sandboxed iframe player
            </li>
          </ul>
        </div>

        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Supported Leagues</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-zinc-400">
            {[
              'Premier League', 'La Liga', 'Bundesliga', 'Serie A',
              'Ligue 1', 'Champions League', 'Europa League', 'MLS',
              'Eredivisie', 'Primeira Liga', 'Serie B', 'Championship'
            ].map(league => (
              <div key={league} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-center">
                {league}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 dark:bg-zinc-900/80 backdrop-blur-sm border border-white/10 dark:border-zinc-800/60 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Contact</h2>
          <div className="space-y-2 text-sm text-zinc-400">
            <p>For inquiries, partnerships, or support:</p>
            <a href="mailto:contact@footballlive.com" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400 hover:bg-violet-600/20 transition-all font-medium">
              📧 contact@footballlive.com
            </a>
          </div>
        </div>

        <div className="text-center text-xs text-zinc-600 py-4">
          <p>© {new Date().getFullYear()} Football Live. All rights reserved.</p>
          <p className="mt-1">All streaming sources are aggregated from third-party networks for validation purposes.</p>
        </div>
      </div>
    </div>
  );
}
