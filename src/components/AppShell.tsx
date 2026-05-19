import type { ReactNode } from "react";
import { BottomTabs } from "./BottomTabs";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient gradient orbs — Midnight Indigo */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-indigo-600/40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 h-[26rem] w-[26rem] rounded-full bg-violet-500/35 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-amber-400/20 blur-3xl" />

      <main className="relative z-10 mx-auto max-w-2xl px-5 pb-32 pt-8">
        {children}
      </main>

      <BottomTabs />
    </div>
  );
}
