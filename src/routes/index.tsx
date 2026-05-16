import { createFileRoute } from "@tanstack/react-router";
import { Heart, MessageCircle, Share2, Plus, Users, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AppShell } from "../components/AppShell";

const suggestedCommunities = [
  { name: "Night Owls", members: "12.4k", tag: "late-night vibes", gradient: "from-indigo-500/50 to-purple-500/40", icon: Sparkles },
  { name: "Design Drift", members: "8.1k", tag: "ui · type · color", gradient: "from-fuchsia-500/50 to-pink-400/40", icon: Users },
  { name: "Lo-fi Loops", members: "23.7k", tag: "music & focus", gradient: "from-cyan-500/50 to-teal-400/40", icon: Sparkles },
  { name: "Builders Club", members: "5.3k", tag: "ship things", gradient: "from-orange-500/50 to-amber-400/40", icon: Users },
];

export const Route = createFileRoute("/")({
  component: Home,
});

const posts = [
  {
    user: "lunadrift",
    vibe: "Sunset coding session 🌇",
    body: "Built my first generative art piece tonight. Feeling the flow state.",
    likes: 248,
    comments: 32,
    gradient: "from-pink-500/40 to-orange-400/30",
  },
  {
    user: "neonsamir",
    vibe: "Tokyo at 3am",
    body: "Found a tiny ramen spot off Shibuya. The broth changed me.",
    likes: 1204,
    comments: 87,
    gradient: "from-indigo-500/40 to-cyan-400/30",
  },
  {
    user: "maya.codes",
    vibe: "Shipped 🚀",
    body: "Launched the beta to 50 friends. 12 bugs already. I love it here.",
    likes: 521,
    comments: 64,
    gradient: "from-violet-500/40 to-fuchsia-400/30",
  },
];

function Home() {
  return (
    <AppShell>
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight">Vibeverse</h1>
        <p className="mt-1 text-sm text-white/60">Match your Vibe</p>
      </header>

      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white/90">Communities for you</h2>
          <Link to="/search" className="text-xs text-white/60 hover:text-white">See all</Link>
        </div>
        <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {suggestedCommunities.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.name}
                className={`min-w-[180px] shrink-0 rounded-2xl border border-white/15 bg-gradient-to-br ${c.gradient} p-4 backdrop-blur-xl`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <p className="mt-3 text-sm font-semibold text-white">{c.name}</p>
                <p className="text-xs text-white/70">{c.tag}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] text-white/70">{c.members} members</span>
                  <button className="flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md hover:bg-white/35">
                    <Plus className="h-3 w-3" /> Join
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="space-y-4">
        {posts.map((p) => (
          <article
            key={p.user}
            className={`rounded-3xl border border-white/15 bg-gradient-to-br ${p.gradient} p-5 backdrop-blur-xl`}
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/30 backdrop-blur-md" />
              <div>
                <p className="text-sm font-semibold">@{p.user}</p>
                <p className="text-xs text-white/70">{p.vibe}</p>
              </div>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/90">
              {p.body}
            </p>
            <div className="mt-4 flex items-center gap-5 text-white/80">
              <button className="flex items-center gap-1.5 text-sm hover:text-white">
                <Heart className="h-4 w-4" /> {p.likes}
              </button>
              <button className="flex items-center gap-1.5 text-sm hover:text-white">
                <MessageCircle className="h-4 w-4" /> {p.comments}
              </button>
              <button className="ml-auto hover:text-white">
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
