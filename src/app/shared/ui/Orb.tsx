import { cn } from '@/app/shared/lib/cn';

interface OrbProps {
  size: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  delay?: number;
  className?: string;
}

export function Orb({ size, top, bottom, left, right, delay = 0, className }: OrbProps) {
  return (
    <div
      className={cn("fixed rounded-full bg-accent opacity-10 blur-3xl pointer-events-none animate-float", className)}
      style={{
        width: size,
        height: size,
        top,
        bottom,
        left,
        right,
        animationDelay: delay ? `${delay}s` : undefined,
      }}
    />
  );
}