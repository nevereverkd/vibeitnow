import type { ReactNode } from "react";
import { BottomTabs } from "./BottomTabs";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0612] text-white">
      {/* Ambient gradient orbs to make the glass actually feel glassy */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 h-[26rem] w-[26rem] rounded-full bg-indigo-500/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-cyan-400/30 blur-3xl" />

      <main className="relative z-10 mx-auto max-w-2xl px-5 pb-32 pt-8">
        {children}
      </main>

      <BottomTabs />
    </div>
  );
}
