"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useUiStore } from "@/store/ui";

export function AskAiDrawer() {
  const open = useUiStore((s) => s.askAiOpen);
  const setOpen = useUiStore((s) => s.setAskAiOpen);
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function ask() {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ mode: "ask", prompt }),
      });
      const data = await res.json();
      setReply(data.summary ?? data.message);
    } catch {
      toast.error("Ask AI failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ask AI</DialogTitle>
          <DialogDescription>
            Lightweight assistance for market context and hedge ideas. Not financial advice.
          </DialogDescription>
        </DialogHeader>
        <Textarea
          placeholder="e.g. How could I hedge a long SOL perp with a prediction market?"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <Button onClick={ask} disabled={loading}>
          {loading ? "Thinking…" : "Ask"}
        </Button>
        {reply && (
          <p className="rounded-xl border border-pulse-border bg-pulse-bg/80 p-4 text-sm leading-relaxed text-pulse-muted">
            {reply}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
