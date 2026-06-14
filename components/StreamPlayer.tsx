"use client";

import { useRef, useEffect, useState, useCallback } from 'react';
import Hls from 'hls.js';

export default function StreamPlayer({ channels = [], matchTitle, customHeaders }: any) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [currentChannel, setCurrentChannel] = useState(0);
  const [error, setError] = useState(false);
  const [playerType, setPlayerType] = useState('iframe');
  const [showIframe, setShowIframe] = useState(false);
  const [sandbox, setSandbox] = useState(true);
  const [loading, setLoading] = useState(false);
  const [theater, setTheater] = useState(false);

  const channel = channels[currentChannel] || channels[0];

  const loadStream = useCallback(() => {
    if (!channel?.url) return;
    setError(false);
    setLoading(true);

    const isHls = channel.url.includes('.m3u8');
    const isMp4 = channel.url.includes('.mp4');

    if (isHls && Hls.isSupported()) {
      setPlayerType('hls');
      if (videoRef.current) {
        const hdrs = customHeaders || channel.headers || {};
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          maxBufferLength: 30,
          xhrSetup: (xhr) => {
            if (hdrs.referer) xhr.setRequestHeader('Referer', hdrs.referer);
            if (hdrs['User-Agent']) xhr.setRequestHeader('User-Agent', hdrs['User-Agent']);
          },
        });
        hls.loadSource(channel.url);
        hls.attachMedia(videoRef.current);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setLoading(false);
          videoRef.current?.play().catch(() => {});
        });
        hls.on(Hls.Events.ERROR, (_, data) => {
          if (data.fatal) {
            setError(true);
            setLoading(false);
          }
        });
        return () => hls.destroy();
      }
    } else if (isHls || isMp4) {
      setPlayerType('native');
      if (videoRef.current) {
        videoRef.current.src = channel.url;
        videoRef.current.onloadeddata = () => setLoading(false);
        videoRef.current.onerror = () => setError(true);
      }
    } else {
      setPlayerType('iframe');
      setLoading(false);
    }
  }, [channel]);

  useEffect(() => {
    loadStream();
  }, [loadStream]);

  const switchChannel = (index: number) => {
    setCurrentChannel(index);
    setShowIframe(false);
    setError(false);
    setLoading(true);
  };

  const reload = () => {
    setError(false);
    setLoading(true);
    setShowIframe(false);
    loadStream();
  };

  if (!channel) {
    return (
      <div className="aspect-video bg-zinc-900 dark:bg-zinc-900 rounded-2xl flex items-center justify-center border border-white/10">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-zinc-800 flex items-center justify-center">
            <svg className="w-8 h-8 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
            </svg>
          </div>
          <p className="text-zinc-500 text-sm">No stream available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className={`relative ${playerType === 'iframe' ? '' : 'bg-black'} rounded-2xl overflow-hidden border border-white/10`}>
        {playerType === 'hls' || playerType === 'native' ? (
          <>
            <video
              ref={videoRef}
              className="w-full aspect-video"
              controls
              autoPlay
              playsInline
              onError={() => setError(true)}
            />
            {loading && (
              <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            {error && (
              <div className="absolute inset-0 bg-zinc-900 flex flex-col items-center justify-center gap-3">
                <svg className="w-10 h-10 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <p className="text-zinc-400 text-sm">Stream error</p>
                <button
                  onClick={reload}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-bold transition-all"
                >
                  Retry
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="w-full aspect-video bg-zinc-900">
            {showIframe ? (
              <div className="relative w-full h-full">
                <iframe
                  ref={iframeRef}
                  src={channel.url}
                  className="w-full h-full"
                  sandbox={sandbox ? "allow-scripts allow-same-origin allow-forms allow-popups" : undefined}
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                />
                {sandbox && (
                  <div className="absolute top-2 right-2 z-10">
                    <button
                      onClick={() => setSandbox(false)}
                      className="px-2 py-1 rounded-lg bg-green-600/80 text-white text-[10px] font-bold backdrop-blur-sm"
                    >
                      🛡️ Ad-Shield ON
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center">
                  <svg className="w-8 h-8 text-violet-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <p className="text-zinc-400 text-sm">{matchTitle || 'Match Stream'}</p>
                <button
                  onClick={() => setShowIframe(true)}
                  className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-bold text-sm shadow-[0_0_12px_rgba(124,58,237,0.2)] hover:shadow-[0_0_18px_rgba(124,58,237,0.4)] active:scale-[0.98] transition-all"
                >
                  ▶ Play Stream
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {channels.map((ch: any, i: number) => (
            <button
              key={ch.id}
              onClick={() => switchChannel(i)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all active:scale-95 ${
                i === currentChannel
                  ? 'bg-violet-600 text-white shadow-[0_0_8px_rgba(124,58,237,0.3)]'
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {ch.name} ({ch.quality})
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={reload}
            className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/10 transition-all"
            title="Reload stream"
          >
            🔄
          </button>
          <button
            onClick={() => setTheater(!theater)}
            className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/10 transition-all"
            title="Toggle theater mode"
          >
            🎭
          </button>
        </div>
      </div>
    </div>
  );
}
