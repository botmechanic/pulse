"use client";

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { cn } from "@/lib/utils";

export function WalletButton({ className }: { className?: string }) {
  return (
    <WalletMultiButton
      className={cn(
        "!h-10 !rounded-full !bg-pulse-fg !px-5 !text-sm !font-semibold !tracking-tight !text-pulse-ink hover:!bg-pulse-fg/90",
        className,
      )}
    />
  );
}
