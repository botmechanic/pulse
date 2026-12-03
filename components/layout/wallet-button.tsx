"use client";

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { cn } from "@/lib/utils";

export function WalletButton({ className }: { className?: string }) {
  return (
    <WalletMultiButton
      className={cn(
        "!h-10 !rounded-md !bg-pulse-accent !px-4 !text-sm !font-medium !text-pulse-ink hover:!bg-pulse-accent/90",
        className,
      )}
    />
  );
}
