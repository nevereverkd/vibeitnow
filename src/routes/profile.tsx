import { createFileRoute } from "@tanstack/react-router";
import { Settings, Grid3x3, Bookmark } from "lucide-react";
import { AppShell } from "../components/AppShell";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

function Profile() {
  return (
    <AppShell>
      <div className="mb-6 flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full border-2 border-white/30 bg-gradient-to-br from-fuchsia-400 to-cyan-400" />
          <div>
            <h1 className="text-2xl font-bold">@you</h1>
            <p className="text-sm text-white/60">Vibing since 2026</p>
          </div>
        </div>
        <button className="rounded-full border border-white/20 bg-white/10 p-2.5 backdrop-blur-xl hover:bg-white/15">
          <Settings className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-3">
        {[
          { label: "Posts", value: "42" },
          { label: "Followers", value: "1.2k" },
          { label: "Following", value: "318" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center backdrop-blur-xl"
          >
            <p className="text-xl font-bold">{s.value}</p>
            <p className="text-[11px] uppercase tracking-widest text-white/60">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <p className="mb-6 text-sm text-white/80 leading-relaxed">
        Designer + maker. Collecting sunsets and synth presets. Currently in
        Lisbon ✨
      </p>

      <div className="mb-3 flex gap-2 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-xl">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white/20 py-2 text-xs font-medium">
          <Grid3x3 className="h-3.5 w-3.5" /> Posts
        </button>
        <button className="flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-xs font-medium text-white/70">
          <Bookmark className="h-3.5 w-3.5" /> Saved
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          "from-pink-400 to-orange-300",
          "from-indigo-400 to-cyan-300",
          "from-violet-400 to-fuchsia-300",
          "from-emerald-400 to-teal-300",
          "from-amber-400 to-rose-300",
          "from-sky-400 to-indigo-300",
        ].map((g, i) => (
          <div
            key={i}
            className={`aspect-square rounded-xl bg-gradient-to-br ${g} border border-white/10`}
          />
        ))}
      </div>
    </AppShell>
  );
}
