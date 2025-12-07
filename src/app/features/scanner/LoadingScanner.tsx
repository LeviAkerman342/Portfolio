'use client';
import { useEffect, useState } from 'react';

export function LoadingScanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div id="scanner" className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg text-accent">
      <div className="text-2xl">SCANNING...</div>
      <div className="text-8xl my-8">НИКИТА</div>
      <div className="text-xl">Flutter-Web Dev</div>
      <div className="scanline" />
    </div>
  );
}