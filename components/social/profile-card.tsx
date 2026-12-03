"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { profileFromWallet } from "@/lib/social";
import { formatPct, formatUsd, shortAddress } from "@/lib/utils";
import { WalletButton } from "@/components/layout/wallet-button";

export function ProfileCard() {
  const { publicKey, connected } = useWallet();

  if (!connected || !publicKey) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your profile</CardTitle>
          <CardDescription>Connect a wallet to generate a public profile.</CardDescription>
        </CardHeader>
        <CardContent>
          <WalletButton />
        </CardContent>
      </Card>
    );
  }

  const profile = profileFromWallet(publicKey.toBase58());

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>{profile.displayName}</CardTitle>
            <CardDescription className="font-mono">
              {shortAddress(profile.wallet, 6)}
            </CardDescription>
          </div>
          <Badge>Wallet profile</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-pulse-muted">{profile.bio}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="PnL" value={formatUsd(profile.pnlUsdc, 0)} />
          <Stat label="Win rate" value={formatPct(profile.winRate)} />
          <Stat label="Trades" value={String(profile.tradeCount)} />
          <Stat label="Followers" value={String(profile.followers)} />
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-pulse-border bg-pulse-bg/80 p-3.5">
      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-pulse-muted">
        {label}
      </div>
      <div className="mt-1.5 font-mono text-sm font-medium text-pulse-fg">
        {value}
      </div>
    </div>
  );
}
