import { Connection, PublicKey, clusterApiUrl, type Commitment } from "@solana/web3.js";

/**
 * Solana connection helpers for Pulse.
 * Prefer NEXT_PUBLIC_SOLANA_RPC_URL (Helius / Triton / etc.) over public RPCs.
 */

export type SolanaCluster = "devnet" | "mainnet-beta";

export const CLUSTER: SolanaCluster =
  (process.env.NEXT_PUBLIC_SOLANA_CLUSTER as SolanaCluster | undefined) ??
  "devnet";

export const RPC_ENDPOINT =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL ??
  clusterApiUrl(CLUSTER);

export const COMMITMENT: Commitment = "confirmed";

let sharedConnection: Connection | null = null;

export function getConnection(): Connection {
  if (!sharedConnection) {
    sharedConnection = new Connection(RPC_ENDPOINT, {
      commitment: COMMITMENT,
      confirmTransactionInitialTimeout: 60_000,
    });
  }
  return sharedConnection;
}

export function toPublicKey(value: string | PublicKey): PublicKey {
  return typeof value === "string" ? new PublicKey(value) : value;
}

export function explorerUrl(
  address: string,
  type: "account" | "tx" = "account",
): string {
  const cluster = CLUSTER === "mainnet-beta" ? "" : `?cluster=${CLUSTER}`;
  return `https://solscan.io/${type}/${address}${cluster}`;
}
