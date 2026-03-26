import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  tone?: "neutral" | "positive" | "warning" | "danger";
  className?: string;
}

const toneStyles = {
  neutral: "border-white/15 bg-white/5 text-ink/90",
  positive: "border-success/40 bg-success/15 text-success",
  warning: "border-warning/50 bg-warning/15 text-warning",
  danger: "border-danger/50 bg-danger/15 text-danger"
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide", toneStyles[tone], className)}>
      {children}
    </span>
  );
}
