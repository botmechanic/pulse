"use client";

import "@/lib/polyfills";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { QueryProvider } from "@/components/providers/query-provider";
import { SolanaWalletProvider } from "@/components/providers/wallet-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <SolanaWalletProvider>
        {children}
        <Toaster
          theme="light"
          position="bottom-right"
          toastOptions={{
            classNames: {
              toast:
                "bg-pulse-panel border border-pulse-border text-pulse-fg shadow-pulse rounded-2xl",
            },
          }}
        />
      </SolanaWalletProvider>
    </QueryProvider>
  );
}
