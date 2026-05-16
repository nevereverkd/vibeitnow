import { createFileRoute } from "@tanstack/react-router";
import { Search as SearchIcon, TrendingUp, Users } from "lucide-react";
import { AppShell } from "../components/AppShell";

export const Route = createFileRoute("/search")({
  component: SearchPage,
});

const communities = [
  { name: "Lofi Coders", members: "12.4k", tag: "music" },
  { name: "Midnight Runners", members: "8.1k", tag: "fitness" },
  { name: "Pixel Garden", members: "23k", tag: "art" },
  { name: "Founder Diaries", members: "5.7k", tag: "startups" },
  { name: "Slow Travel", members: "31k", tag: "travel" },
  { name: "Synth Heads", members: "9.3k", tag: "music" },
];

function SearchPage() {
  return (
    <AppShell>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Discover</h1>
        <p className="mt-1 text-sm text-white/60">Find your people.</p>
      </header>

      <div className="relative mb-6">
        <SearchIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
        <input
          type="text"
          placeholder="Search communities, vibes, people…"
          className="w-full rounded-2xl border border-white/15 bg-white/10 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-white/50 backdrop-blur-xl focus:border-white/30 focus:outline-none"
        />
      </div>

      <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
        <TrendingUp className="h-3.5 w-3.5" /> Trending communities
      </div>

      <div className="grid grid-cols-2 gap-3">
        {communities.map((c) => (
          <button
            key={c.name}
            className="rounded-2xl border border-white/15 bg-white/10 p-4 text-left backdrop-blur-xl transition hover:bg-white/15"
          >
            <p className="text-sm font-semibold">{c.name}</p>
            <p className="mt-0.5 text-xs text-white/60">#{c.tag}</p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-white/70">
              <Users className="h-3 w-3" /> {c.members}
            </div>
          </button>
        ))}
      </div>
    </AppShell>
  );
}
