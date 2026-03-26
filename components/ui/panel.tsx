import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-2xl border border-white/10 bg-panel/80 p-5 shadow-panel backdrop-blur", className)}>
      {children}
    </section>
  );
}
