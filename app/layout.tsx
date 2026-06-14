import './globals.css';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata = {
  title: 'Sport Live — Free Live Sports Streaming',
  description: 'Watch live football, basketball, tennis, motorsport and more for free. Real-time scores and free streams from leagues around the world.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#040405" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem('theme');
                if (saved === 'light' || (!saved && window.matchMedia('(prefers-color-scheme: light)').matches)) {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                } else {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                }
              } catch (_) {}
            `
          }}
        />
      </head>
      <body className="antialiased min-h-screen relative bg-[#040405] text-zinc-100 flex flex-col items-center transition-colors duration-300 w-full" suppressHydrationWarning>
        <div className="glow-orb glow-orb-purple w-[600px] h-[600px] -top-[200px] -left-[150px] opacity-15" />
        <div className="glow-orb glow-orb-emerald w-[500px] h-[500px] top-[40%] -right-[150px] opacity-10" />
        <div className="glow-orb glow-orb-purple w-[600px] h-[600px] -bottom-[200px] left-[10%] opacity-15" />

        <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 dark:border-zinc-900/60 dark:bg-[#050508]/60 backdrop-blur-md transition-colors duration-300 flex justify-center w-full">
          <div className="flex h-16 w-full max-w-7xl mx-auto items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="/" className="flex items-center gap-3 group transition-all">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 shadow-[0_0_12px_rgba(124,58,237,0.25)] group-hover:shadow-[0_0_18px_rgba(124,58,237,0.5)] group-hover:scale-105 transition-all">
                <svg className="h-5 w-5 text-white animate-pulse-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-[16px] font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">Sport Live</span>
                <span className="text-[10px] text-zinc-500 font-medium -mt-1 tracking-wider uppercase">Free streaming</span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-1">
              <a href="/" className="px-4 py-2 rounded-lg text-xs font-bold text-zinc-300 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                <span className="mr-1">🔴</span> Live
              </a>
              <a href="/football" className="px-4 py-2 rounded-lg text-xs font-bold text-zinc-300 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                <span className="mr-1">⚽</span> Football
              </a>
              <a href="/basketball" className="px-4 py-2 rounded-lg text-xs font-bold text-zinc-300 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                <span className="mr-1">🏀</span> Basketball
              </a>
              <a href="/tennis" className="px-4 py-2 rounded-lg text-xs font-bold text-zinc-300 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                <span className="mr-1">🎾</span> Tennis
              </a>
              <a href="/others" className="px-4 py-2 rounded-lg text-xs font-bold text-zinc-300 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                <span className="mr-1">📋</span> Others
              </a>
              <a href="/multistream" className="px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-[0_0_12px_rgba(124,58,237,0.2)] hover:shadow-[0_0_18px_rgba(124,58,237,0.45)] hover:scale-105 active:scale-95 transition-all">Multi-View</a>
            </nav>

            <div className="flex items-center gap-2.5">
              <a href="/api-hub" className="hidden sm:flex px-3 py-1.5 rounded-lg text-xs font-bold border border-white/10 dark:border-zinc-800/60 bg-white/5 dark:bg-zinc-900/30 text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:border-violet-500/30 transition-all">
                API
              </a>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="relative z-10 w-full flex flex-col items-center py-6 px-4 sm:px-6 lg:px-8 flex-1">
          <div className="w-full max-w-7xl mx-auto flex flex-col items-stretch">
            {children}
          </div>
        </main>

        <footer className="relative z-10 border-t border-white/60 dark:border-zinc-900/60 py-8 px-4 bg-white/60 dark:bg-[#040405]/90 transition-all duration-300 flex justify-center w-full">
          <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-zinc-500 dark:text-zinc-600 px-4">
            <div className="space-y-1">
              <p className="font-semibold text-zinc-700 dark:text-zinc-400">Sport Live Streaming</p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                <a href="/football" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">⚽ Football</a>
                <span className="text-zinc-700 dark:text-zinc-800">|</span>
                <a href="/basketball" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">🏀 Basketball</a>
                <span className="text-zinc-700 dark:text-zinc-800">|</span>
                <a href="/tennis" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">🎾 Tennis</a>
                <span className="text-zinc-700 dark:text-zinc-800">|</span>
                <a href="/others" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">🏎️ Motorsport</a>
                <span className="text-zinc-700 dark:text-zinc-800">|</span>
                <a href="/others" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">🥊 MMA/UFC</a>
              </div>
              <p className="mt-2">© {new Date().getFullYear()} Sport Live. All streaming sources are aggregated from third-party networks.</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a href="/about" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors font-medium">About</a>
              <span className="text-zinc-700 dark:text-zinc-800">|</span>
              <a href="/api-hub" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors font-medium">API Hub</a>
              <span className="text-zinc-700 dark:text-zinc-800">|</span>
              <a href="mailto:contact@sportlive.com" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors font-medium">Contact</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
