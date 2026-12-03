import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Bot, LineChart, Users } from "lucide-react";
import { WalletButton } from "@/components/layout/wallet-button";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(15,118,110,0.14), transparent 70%)",
        }}
      />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pulse-fg text-sm font-semibold text-pulse-ink">
            P
          </span>
          <span className="font-display text-2xl text-pulse-fg">Pulse</span>
        </Link>
        <Suspense
          fallback={<div className="h-10 w-28 rounded-full bg-pulse-panel" />}
        >
          <WalletButton />
        </Suspense>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-24 pt-8 md:px-10">
        <p className="font-display text-6xl leading-[0.95] tracking-tight text-pulse-fg sm:text-7xl md:text-8xl">
          Pulse
        </p>
        <h1 className="mt-6 max-w-xl text-xl font-medium leading-snug tracking-tight text-pulse-fg/85 sm:text-2xl">
          The calm terminal for Solana perps and prediction markets.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-pulse-muted">
          Institutional clarity for Phoenix perpetuals, PREDICT pm-AMM, social
          copy trading, and always-on market watchers.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/markets">
              Enter app
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/social">Explore social</Link>
          </Button>
        </div>

        <div className="mt-20 grid gap-8 border-t border-pulse-border/80 pt-12 sm:grid-cols-3">
          <Feature
            icon={<LineChart className="h-4 w-4" />}
            title="Unified markets"
            body="Create binary markets, trade YES/NO, and view related Phoenix perps side-by-side."
          />
          <Feature
            icon={<Users className="h-4 w-4" />}
            title="Social proof"
            body="Wallet profiles, transparent leaderboards, and one-tap copy confirmations."
          />
          <Feature
            icon={<Bot className="h-4 w-4" />}
            title="Always on"
            body="Pulse Watcher digests keep monitoring while you are away."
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
    <div className="space-y-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pulse-accent-soft text-pulse-accent">
        {icon}
      </div>
      <h2 className="text-sm font-semibold tracking-tight text-pulse-fg">
        {title}
      </h2>
      <p className="text-sm leading-relaxed text-pulse-muted">{body}</p>
    </div>
  );
}
