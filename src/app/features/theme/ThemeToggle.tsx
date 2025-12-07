'use client';

import { useTheme } from "./useTheme";


export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      id="theme-toggle"
      className={`
        fixed top-8 right-8 z-[9999]
        w-16 h-16 rounded-full
        border-4 border-accent
        bg-black/50 backdrop-blur-xl
        text-accent text-3xl font-black
        flex items-center justify-center
        shadow-[0_0_40px_rgba(57,255,20,0.6)]
        transition-all duration-500
        hover:scale-125 hover:rotate-360 hover:shadow-[0_0_80px_rgba(57,255,20,1)]
        active:scale-95
        group
      `}
      aria-label="Переключить тему"
    >
      {/* НЕОНОВЫЙ ГЛИТЧ-ЭФФЕКТ */}
      <span className="relative">
        <span className="absolute inset-0 text-accent opacity-0 group-hover:opacity-100 animate-ping">
          {theme === 'dark' ? 'Moon' : 'Sun'}
        </span>
        <span className="relative">
          {theme === 'dark' ? 'Moon' : 'Sun'}
        </span>
      </span>

      {/* ПУЛЬСИРУЮЩЕЕ КОЛЬЦО */}
      <span className="absolute inset-0 rounded-full border-4 border-accent/50 animate-ping opacity-0 group-hover:opacity-100" />
    </button>
  );
}