'use client';
import { useRef, useState, useEffect } from 'react';

export function useAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unlock = () => {
      audioRef.current?.play().catch(() => {});
      document.body.removeEventListener('click', unlock);
      document.body.removeEventListener('touchstart', unlock);
    };
    document.body.addEventListener('click', unlock);
    document.body.addEventListener('touchstart', unlock);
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

  return { audioRef, isPlaying, toggle };
}