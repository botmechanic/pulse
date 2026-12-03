"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  LayoutDashboard,
  LineChart,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WalletButton } from "@/components/layout/wallet-button";
import { useUiStore } from "@/store/ui";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "/markets", label: "Markets", icon: LayoutDashboard },
  { href: "/portfolio", label: "Portfolio", icon: Wallet },
  { href: "/social", label: "Social", icon: Users },
  { href: "/settings", label: "Watcher", icon: Bot },
];

export function Sidebar() {
  const pathname = usePathname();
  const setAskAiOpen = useUiStore((s) => s.setAskAiOpen);

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-pulse-border bg-pulse-panel/80 backdrop-blur">
      <div className="flex h-14 items-center gap-2 border-b border-pulse-border px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-pulse-accent/15 text-pulse-accent">
            <Activity className="h-4 w-4" />
          </span>
          <span className="font-display text-lg tracking-tight text-pulse-fg">
            Pulse
          </span>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-pulse-accent/10 text-pulse-accent"
                  : "text-pulse-muted hover:bg-pulse-panel-hover hover:text-pulse-fg",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
        <Link
          href="/trade/DemoPred111111111111111111111111111111111"
          className={cn(
            "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
            pathname.startsWith("/trade")
              ? "bg-pulse-accent/10 text-pulse-accent"
              : "text-pulse-muted hover:bg-pulse-panel-hover hover:text-pulse-fg",
          )}
        >
          <LineChart className="h-4 w-4" />
          Trade
        </Link>
      </nav>

      <div className="space-y-2 border-t border-pulse-border p-3">
        <Button
          variant="secondary"
          className="w-full justify-start"
          onClick={() => setAskAiOpen(true)}
        >
          <Sparkles className="h-4 w-4" />
          Ask AI
        </Button>
        <WalletButton className="!w-full !justify-center" />
      </div>
    </aside>
  );
}
