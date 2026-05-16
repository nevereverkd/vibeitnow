import { createFileRoute } from "@tanstack/react-router";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import { AppShell } from "../components/AppShell";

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
        <p className="mt-1 text-sm text-white/60">Your feed of good energy.</p>
      </header>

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
