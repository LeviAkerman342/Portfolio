// src/features/player/ui/CyberPlayer.tsx
'use client';

import { useRef, useState, useEffect } from 'react';

export function CyberPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unlock = () => {
      audioRef.current?.play().catch(() => {});
      document.removeEventListener('click', unlock);
      document.removeEventListener('touchstart', unlock);
    };
    document.addEventListener('click', unlock);
    document.addEventListener('touchstart', unlock);
  }, []);

  const toggle = () => {
    if (audioRef.current?.paused) {
      audioRef.current?.play();
      setIsPlaying(true);
    } else {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div id="cyber-player" className="fixed bottom-8 right-8 z-[999]">
      <div className="player-glow" />
      <div className="player-body">
        <div className="visualizer">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bar" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
        <div className="track-info">
          <div className="track-name glitch" data-text="ＮＩＧＨＴ ＤＲＩＶＥ">
            ＮＩＧＨＴ ＤＲＩＶＥ
          </div>
          <div className="artist">cyberpunk.fm ♪</div>
        </div>
        <div className="controls">
          <button onClick={toggle} className="control-btn">
            <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`} />
          </button>
        </div>
      </div>

      <audio ref={audioRef} loop preload="auto">
        <source src="@/1.mp4" type="audio/mpeg" />
      </audio>
    </div>
  );
}