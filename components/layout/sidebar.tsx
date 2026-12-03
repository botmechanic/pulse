"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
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
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-pulse-border bg-pulse-panel/90 backdrop-blur-md">
      <div className="flex h-16 items-center px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pulse-fg text-xs font-semibold text-pulse-ink">
            P
          </span>
          <span className="font-display text-xl text-pulse-fg">Pulse</span>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3 py-2">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-pulse-muted/80">
          Workspace
        </p>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-pulse-accent-soft text-pulse-accent"
                  : "text-pulse-muted hover:bg-pulse-panel-hover hover:text-pulse-fg",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              {label}
            </Link>
          );
        })}
        <Link
          href="/trade/DemoPred111111111111111111111111111111111"
          className={cn(
            "flex items-center gap-2.5 rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
            pathname.startsWith("/trade")
              ? "bg-pulse-accent-soft text-pulse-accent"
              : "text-pulse-muted hover:bg-pulse-panel-hover hover:text-pulse-fg",
          )}
        >
          <LineChart className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          Trade
        </Link>
      </nav>

      <div className="space-y-2 border-t border-pulse-border p-4">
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
