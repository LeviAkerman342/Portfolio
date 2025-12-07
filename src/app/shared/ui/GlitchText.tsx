import { cn } from "../lib/cn";


interface GlitchTextProps {
  children: string;
  className?: string;
}

export function GlitchText({ children, className }: GlitchTextProps) {
  return (
    <span className={cn("relative inline-block", className)} data-text={children}>
      {children}
    </span>
  );
}