import { createFileRoute } from "@tanstack/react-router";
import { Search, Edit3 } from "lucide-react";
import { AppShell } from "../components/AppShell";

export const Route = createFileRoute("/chats")({
  head: () => ({
    meta: [
      { title: "Chats — Vibeverse" },
      { name: "description", content: "Your conversations on Vibeverse." },
    ],
  }),
  component: Chats,
});

const chats = [
  { name: "Luna Drift", msg: "wait you saw the sunset too?? 🌇", time: "2m", unread: 2, gradient: "from-pink-400 to-orange-300" },
  { name: "Neon Samir", msg: "sending you the ramen spot rn", time: "14m", unread: 1, gradient: "from-indigo-400 to-cyan-300" },
  { name: "Maya", msg: "12 bugs and counting lol", time: "1h", unread: 0, gradient: "from-violet-400 to-fuchsia-300" },
  { name: "Pixel Garden", msg: "new drop tomorrow 👀", time: "3h", unread: 5, gradient: "from-emerald-400 to-teal-300" },
  { name: "Kai", msg: "ok but the synth tho", time: "1d", unread: 0, gradient: "from-amber-400 to-rose-300" },
];

function Chats() {
  return (
    <AppShell>
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Chats</h1>
        <button className="rounded-full border border-white/20 bg-white/10 p-2.5 backdrop-blur-xl hover:bg-white/15">
          <Edit3 className="h-4 w-4" />
        </button>
      </header>

      <div className="relative mb-5">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
        <input
          type="text"
          placeholder="Search messages…"
          className="w-full rounded-2xl border border-white/15 bg-white/10 py-3 pl-11 pr-4 text-sm placeholder:text-white/50 backdrop-blur-xl focus:border-white/30 focus:outline-none"
        />
      </div>

      <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xl divide-y divide-white/10">
        {chats.map((c) => (
          <button key={c.name} className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-white/5 first:rounded-t-3xl last:rounded-b-3xl">
            <div className={`h-12 w-12 shrink-0 rounded-full bg-gradient-to-br ${c.gradient} border border-white/20`} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-sm font-semibold">{c.name}</p>
                <span className="text-[11px] text-white/50">{c.time}</span>
              </div>
              <p className="truncate text-xs text-white/70">{c.msg}</p>
            </div>
            {c.unread > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[10px] font-bold text-black">
                {c.unread}
              </span>
            )}
          </button>
        ))}
      </div>
    </AppShell>
  );
}
