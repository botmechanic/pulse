import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Newsreader } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import "./globals.css";

const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Pulse — Social Trading Terminal",
  description:
    "Unify Solana perps (Phoenix) and prediction markets (pm-AMM) with social copy-trading and lightweight AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-pulse-fg">
        <AppProviders>
          {children}
          <AskAiDrawer />
        </AppProviders>
      </body>
    </html>
  );
}
