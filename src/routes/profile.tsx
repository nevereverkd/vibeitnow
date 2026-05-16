import { createFileRoute } from "@tanstack/react-router";
import {
  Settings,
  Grid3x3,
  Bookmark,
  BadgeCheck,
  MapPin,
  Sparkles,
  Share2,
  Crown,
  Flame,
  Music,
  Camera,
  Heart,
} from "lucide-react";
import { AppShell } from "../components/AppShell";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Vibeverse" },
      { name: "description", content: "Your Vibeverse profile." },
    ],
  }),
  component: Profile,
});

const highlights = [
  { label: "Lisbon", icon: MapPin, gradient: "from-amber-400 to-rose-400" },
  { label: "Synths", icon: Music, gradient: "from-fuchsia-400 to-violet-500" },
  { label: "Film", icon: Camera, gradient: "from-cyan-400 to-indigo-500" },
  { label: "Loves", icon: Heart, gradient: "from-pink-400 to-orange-400" },
];

const posts = [
  { gradient: "from-pink-400 via-rose-400 to-orange-300", label: "sunset run" },
  { gradient: "from-indigo-500 via-violet-500 to-fuchsia-400", label: "studio" },
  { gradient: "from-emerald-400 via-teal-400 to-cyan-300", label: "garden" },
  { gradient: "from-amber-300 via-orange-400 to-rose-400", label: "golden hr" },
  { gradient: "from-sky-400 via-blue-500 to-indigo-400", label: "midnight" },
  { gradient: "from-violet-500 via-fuchsia-500 to-pink-400", label: "show" },
];

function Profile() {
  return (
    <AppShell>
      {/* Hero card */}
      <div className="relative mb-6 overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 backdrop-blur-2xl">
        {/* cover */}
        <div className="relative h-32 bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-400">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.4),transparent_55%)]" />
          <div className="absolute right-3 top-3 flex gap-2">
            <button className="rounded-full border border-white/25 bg-white/15 p-2 backdrop-blur-xl hover:bg-white/25">
              <Share2 className="h-3.5 w-3.5" />
            </button>
            <button className="rounded-full border border-white/25 bg-white/15 p-2 backdrop-blur-xl hover:bg-white/25">
              <Settings className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* avatar + identity */}
        <div className="px-5 pb-5">
          <div className="-mt-10 flex items-end justify-between">
            <div className="relative">
              <div className="h-24 w-24 rounded-full border-4 border-[#0a0612] bg-gradient-to-br from-fuchsia-400 via-pink-400 to-amber-300 shadow-[0_8px_32px_rgba(236,72,153,0.4)]">
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.5),transparent_50%)]" />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0a0612] bg-gradient-to-br from-amber-300 to-orange-500 shadow-lg">
                <Crown className="h-3.5 w-3.5 text-black" strokeWidth={2.5} />
              </span>
            </div>
            <button className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-black shadow-lg transition hover:bg-white/90">
              Edit profile
            </button>
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl font-bold tracking-tight">Alex Mercer</h1>
              <BadgeCheck className="h-4 w-4 text-cyan-300" />
            </div>
            <p className="text-sm text-white/60">@you · she/her</p>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Designer + maker. Collecting sunsets and synth presets.
            <br />
            Currently in Lisbon ✨
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-white/70">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 backdrop-blur-md">
              <MapPin className="h-3 w-3" /> Lisbon, PT
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-amber-200 backdrop-blur-md">
              <Flame className="h-3 w-3" /> 47 day streak
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-300/30 bg-fuchsia-300/10 px-2.5 py-1 text-fuchsia-200 backdrop-blur-md">
              <Sparkles className="h-3 w-3" /> Pro member
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-3 gap-3">
        {[
          { label: "Posts", value: "142" },
          { label: "Followers", value: "12.4k" },
          { label: "Following", value: "318" },
        ].map((s, i) => (
          <div
            key={s.label}
            className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-4 text-center backdrop-blur-xl"
          >
            {i === 1 && (
              <div className="pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full bg-fuchsia-400/30 blur-2xl" />
            )}
            <p className="text-2xl font-bold tracking-tight">{s.value}</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.15em] text-white/60">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Highlights */}
      <div className="mb-6">
        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/50">
          Highlights
        </p>
        <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
          {highlights.map((h) => (
            <button
              key={h.label}
              className="group flex shrink-0 flex-col items-center gap-1.5"
            >
              <div
                className={`relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br ${h.gradient} shadow-lg transition group-hover:scale-105`}
              >
                <div className="absolute inset-0.5 rounded-full bg-[#0a0612]/40 backdrop-blur-sm" />
                <h.icon className="relative h-5 w-5" />
              </div>
              <span className="text-[10px] text-white/70">{h.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex gap-1 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-xl">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white/20 py-2 text-xs font-medium shadow-inner">
          <Grid3x3 className="h-3.5 w-3.5" /> Posts
        </button>
        <button className="flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-xs font-medium text-white/70 hover:text-white">
          <Bookmark className="h-3.5 w-3.5" /> Saved
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {posts.map((p, i) => (
          <div
            key={i}
            className={`group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${p.gradient} shadow-lg transition hover:scale-[1.02]`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_55%)]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent p-2">
              <span className="text-[10px] font-medium text-white/90">
                {p.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
