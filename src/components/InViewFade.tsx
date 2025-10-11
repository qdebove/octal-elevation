import type { ReactNode } from "react";
import { useInView } from "@/lib/useInView";

interface InViewFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function InViewFade({ children, className, delay = 0 }: InViewFadeProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();

  const classes = ["in-view-fade", isVisible ? "in-view-visible" : null, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={classes}
    >
      {children}
    </div>
  );
}
