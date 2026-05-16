import { createFileRoute } from "@tanstack/react-router";
import { Search as SearchIcon, TrendingUp, Users, SlidersHorizontal, BadgeCheck, RotateCcw, Send, Globe2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "../components/AppShell";

export const Route = createFileRoute("/search")({
  component: SearchPage,
});

const communities = [
  { name: "Lofi Coders", members: "12.4k", tag: "music", verified: true },
  { name: "Midnight Runners", members: "8.1k", tag: "fitness", verified: false },
  { name: "Pixel Garden", members: "23k", tag: "art", verified: true },
  { name: "Founder Diaries", members: "5.7k", tag: "startups", verified: true },
  { name: "Slow Travel", members: "31k", tag: "travel", verified: false },
  { name: "Synth Heads", members: "9.3k", tag: "music", verified: false },
];

const genders = ["Anyone", "Female", "Male", "Non-binary"] as const;
const interests = ["Music", "Fitness", "Art", "Startups", "Travel", "Gaming", "Food", "Coding"];

const DEFAULTS = {
  gender: "Anyone" as (typeof genders)[number],
  ageRange: [18, 35] as [number, number],
  distance: 15,
  matchRate: 60,
  interests: ["Music"],
};

function SearchPage() {
  const [gender, setGender] = useState<(typeof genders)[number]>(DEFAULTS.gender);
  const [ageRange, setAgeRange] = useState<[number, number]>(DEFAULTS.ageRange);
  const [distance, setDistance] = useState(DEFAULTS.distance);
  const [matchRate, setMatchRate] = useState(DEFAULTS.matchRate);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(DEFAULTS.interests);
  const [audience, setAudience] = useState<string>("Everyone");

  const reset = () => {
    setGender(DEFAULTS.gender);
    setAgeRange(DEFAULTS.ageRange);
    setDistance(DEFAULTS.distance);
    setMatchRate(DEFAULTS.matchRate);
    setSelectedInterests(DEFAULTS.interests);
    toast("Filters reset to defaults");
  };

  const postRequirements = () => {
    const where = audience === "Everyone" ? "Everyone" : `#${audience}`;
    toast.success(`Requirements posted to ${where}`, {
      description: `${gender} · ${ageRange[0]}–${ageRange[1]} · ${distance}km · ${matchRate}%+ match`,
    });
  };

  const toggleInterest = (i: string) =>
    setSelectedInterests((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    );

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

      {/* Search requirements / filters */}
      <section
        className="mb-6 rounded-3xl border border-white/15 p-4 backdrop-blur-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
        }}
      >
        <div className="mb-4 flex items-center justify-between gap-2 text-xs uppercase tracking-widest text-white/70">
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Search requirements
          </span>
          <button
            onClick={reset}
            className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-medium normal-case tracking-normal text-white/80 backdrop-blur-md transition hover:bg-white/20"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>

        {/* Gender */}
        <div className="mb-4">
          <p className="mb-2 text-[11px] uppercase tracking-wider text-white/50">Gender</p>
          <div className="flex flex-wrap gap-2">
            {genders.map((g) => {
              const active = gender === g;
              return (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                    active
                      ? "bg-white/90 text-black"
                      : "border border-white/15 bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        {/* Age */}
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-wider text-white/50">Age</p>
            <p className="text-xs text-white/80">
              {ageRange[0]} – {ageRange[1]}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={18}
              max={65}
              value={ageRange[0]}
              onChange={(e) =>
                setAgeRange([Math.min(+e.target.value, ageRange[1] - 1), ageRange[1]])
              }
              className="vibe-range flex-1"
            />
            <input
              type="range"
              min={18}
              max={65}
              value={ageRange[1]}
              onChange={(e) =>
                setAgeRange([ageRange[0], Math.max(+e.target.value, ageRange[0] + 1)])
              }
              className="vibe-range flex-1"
            />
          </div>
        </div>

        {/* Distance */}
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-wider text-white/50">Distance</p>
            <p className="text-xs text-white/80">{distance} km</p>
          </div>
          <input
            type="range"
            min={1}
            max={100}
            value={distance}
            onChange={(e) => setDistance(+e.target.value)}
            className="vibe-range w-full"
          />
        </div>

        {/* Match rate */}
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-wider text-white/50">
              Interest matching rate
            </p>
            <p className="text-xs text-white/80">{matchRate}%+</p>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={matchRate}
            onChange={(e) => setMatchRate(+e.target.value)}
            className="vibe-range w-full"
          />
        </div>

        {/* Interests */}
        <div>
          <p className="mb-2 text-[11px] uppercase tracking-wider text-white/50">Interests</p>
          <div className="flex flex-wrap gap-2">
            {interests.map((i) => {
              const active = selectedInterests.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => toggleInterest(i)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                    active
                      ? "bg-white/90 text-black"
                      : "border border-white/15 bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {i}
                </button>
              );
            })}
          </div>
        </div>

        {/* Post requirements */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="mb-2 text-[11px] uppercase tracking-wider text-white/50">Post to</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setAudience("Everyone")}
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                audience === "Everyone"
                  ? "bg-white/90 text-black"
                  : "border border-white/15 bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              <Globe2 className="h-3 w-3" /> Everyone
            </button>
            {communities.map((c) => {
              const active = audience === c.name;
              return (
                <button
                  key={c.name}
                  onClick={() => setAudience(c.name)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-md transition ${
                    active
                      ? "bg-white/90 text-black"
                      : "border border-white/15 bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  #{c.name}
                </button>
              );
            })}
          </div>

          <button
            onClick={postRequirements}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-orange-400 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:opacity-95"
          >
            <Send className="h-4 w-4" /> Post requirements
          </button>
        </div>
      </section>

      <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
        <TrendingUp className="h-3.5 w-3.5" /> Trending communities
      </div>

      <div className="grid grid-cols-2 gap-3">
        {communities.map((c) => (
          <button
            key={c.name}
            className="rounded-2xl border border-white/15 bg-white/10 p-4 text-left backdrop-blur-xl transition hover:bg-white/15"
          >
            <p className="flex items-center gap-1 text-sm font-semibold">
              {c.name}
              {c.verified && <BadgeCheck className="h-4 w-4 fill-sky-400 text-white" />}
            </p>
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
