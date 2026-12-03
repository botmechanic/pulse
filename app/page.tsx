import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { Activity, ArrowRight, Bot, LineChart, Users } from "lucide-react";
import { WalletButton } from "@/components/layout/wallet-button";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,42,54,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(30,42,54,0.35) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent)",
        }}
      />

      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-pulse-accent/15 text-pulse-accent">
            <Activity className="h-4 w-4" />
          </span>
          <span className="font-display text-xl tracking-tight">Pulse</span>
        </div>
        <Suspense fallback={<div className="h-10 w-28 rounded-md bg-pulse-panel" />}>
          <WalletButton />
        </Suspense>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 pb-20 pt-10 md:px-10">
        <p className="mb-4 font-display text-5xl tracking-tight text-pulse-fg sm:text-6xl md:text-7xl">
          Pulse
        </p>
        <h1 className="max-w-2xl text-xl font-medium leading-snug text-pulse-fg/90 sm:text-2xl">
          Social trading terminal for Solana perps & prediction markets.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-pulse-muted">
          Phoenix perpetuals, PREDICT pm-AMM, copy trading, and always-on
          watchers — one dark terminal built for the hackathon demo judges will
          actually open.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/markets">
              Open terminal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Suspense fallback={<div className="h-10 w-28 rounded-md bg-pulse-panel" />}>
            <WalletButton />
          </Suspense>
        </div>

        <div className="mt-16 grid gap-6 border-t border-pulse-border pt-10 sm:grid-cols-3">
          <Feature
            icon={<LineChart className="h-4 w-4" />}
            title="pm-AMM + Phoenix"
            body="Create binary markets, trade YES/NO, and view related perps side-by-side."
          />
          <Feature
            icon={<Users className="h-4 w-4" />}
            title="Social copy"
            body="Wallet profiles, leaderboard stubs, and one-click copy-trade confirmations."
          />
          <Feature
            icon={<Bot className="h-4 w-4" />}
            title="Pulse Watcher"
            body="Grok Bot-ready digests that keep watching while you are offline."
          />
        </div>
      </main>
    </div>
  );
}

function Feature({
  icon,
  title,
  body,
}: {
  icon: ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-pulse-accent">
        {icon}
        <span className="text-sm font-semibold text-pulse-fg">{title}</span>
      </div>
      <p className="text-sm leading-relaxed text-pulse-muted">{body}</p>
    </div>
  );
}
