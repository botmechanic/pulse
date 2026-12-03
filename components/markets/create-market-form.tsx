"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { claimDevnetFaucet } from "@/lib/pm-amm";
import { explorerTx, formatTxError } from "@/lib/pm-amm-signing";
import { useCreateMarket } from "@/hooks/use-prediction-markets";
import { probabilityToBps } from "@/lib/utils";

export function CreateMarketForm() {
  const wallet = useWallet();
  const create = useCreateMarket();
  const [name, setName] = useState("");
  const [days, setDays] = useState("7");
  const [initialYes, setInitialYes] = useState("50");
  const [deposit, setDeposit] = useState("50");
  const [faucetBusy, setFaucetBusy] = useState(false);

  async function onFaucet() {
    if (!wallet.publicKey) {
      toast.error("Connect a wallet first");
      return;
    }
    setFaucetBusy(true);
    try {
      const result = await claimDevnetFaucet(wallet.publicKey.toBase58());
      if (!result.ok) throw new Error(result.error ?? "Faucet failed");
      toast.success(`Faucet: ${result.amount ?? 1000} mUSDC`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Faucet failed");
    } finally {
      setFaucetBusy(false);
    }
  }

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Enter a market question");
      return;
    }

    try {
      const result = await create.mutateAsync({
        name: name.trim(),
        durationSecs: Math.max(300, Number(days) * 86_400),
        initialPriceBps: probabilityToBps(Number(initialYes) / 100),
        depositUsdc: Number(deposit),
      });
      toast.success(`Market #${result.marketId} created`, {
        description: result.marketPda,
        action: {
          label: "Tx",
          onClick: () => window.open(explorerTx(result.signature), "_blank"),
        },
      });
      setName("");
    } catch (err) {
      console.error(err);
      toast.error(formatTxError(err));
    }
  }

  const busy = create.isPending || faucetBusy;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create binary market</CardTitle>
        <CardDescription>
          <code className="text-pulse-accent">send.createMarket</code> — human
          USDC for liquidity, duration ≥ 300s, YES seed 1–99%.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onCreate} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="q">Question</Label>
            <Input
              id="q"
              placeholder="Will SOL close above $220 this week?"
              value={name}
              maxLength={64}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="days">Days</Label>
              <Input
                id="days"
                type="number"
                min={1}
                value={days}
                onChange={(e) => setDays(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yes">YES %</Label>
              <Input
                id="yes"
                type="number"
                min={1}
                max={99}
                value={initialYes}
                onChange={(e) => setInitialYes(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dep">Liquidity</Label>
              <Input
                id="dep"
                type="number"
                min={1}
                value={deposit}
                onChange={(e) => setDeposit(e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={busy}>
              {create.isPending ? "Working…" : "Create market"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={busy}
              onClick={onFaucet}
            >
              Claim mUSDC faucet
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
