import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Lock, Globe } from "lucide-react";
import { useState } from "react";
import { AppShell } from "../components/AppShell";

export const Route = createFileRoute("/new")({
  component: NewCommunity,
});

function NewCommunity() {
  const [privacy, setPrivacy] = useState<"public" | "private">("public");

  return (
    <AppShell>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">New community</h1>
        <p className="mt-1 text-sm text-white/60">
          Start a space for your vibe.
        </p>
      </header>

      <div className="space-y-4 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
        <div>
          <label className="text-xs uppercase tracking-widest text-white/60">
            Name
          </label>
          <input
            type="text"
            placeholder="e.g. Sunset Coders"
            className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-white/60">
            Description
          </label>
          <textarea
            rows={4}
            placeholder="What's this community about?"
            className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
          />
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-white/60">
            Privacy
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {([
              { key: "public", icon: Globe, label: "Public" },
              { key: "private", icon: Lock, label: "Private" },
            ] as const).map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                onClick={() => setPrivacy(key)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm transition ${
                  privacy === key
                    ? "border-white/40 bg-white/20"
                    : "border-white/15 bg-white/5 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-white/90">
          <Sparkles className="h-4 w-4" /> Create community
        </button>
      </div>
    </AppShell>
  );
}
