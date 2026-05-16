import { Link, useRouterState } from "@tanstack/react-router";
import { Home, MessageCircle, Search, PlusCircle, User } from "lucide-react";

const tabs = [
  { to: "/", label: "Home", icon: Home },
  { to: "/chats", label: "Chats", icon: MessageCircle },
  { to: "/search", label: "Search", icon: Search },
  { to: "/new", label: "New", icon: PlusCircle },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomTabs() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-4"
    >
      <div
        className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl backdrop-saturate-150"
        style={{
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
        }}
      >
        {tabs.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`group flex flex-col items-center justify-center rounded-full px-4 py-2 transition-all duration-300 ${
                active
                  ? "bg-white/25 text-white shadow-inner"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
              <span className="mt-0.5 text-[10px] font-medium tracking-wide">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
