"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_HEDGE_IDEAS } from "@/lib/social";

export function HedgeIdeas() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hedge ideas</CardTitle>
        <CardDescription>
          Defined-risk prediction offsets for open perps. Clearly non-advice.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {DEMO_HEDGE_IDEAS.map((idea) => (
          <div
            key={idea.id}
            className="rounded-xl border border-pulse-border bg-pulse-bg/40 p-4"
          >
            <div className="mb-2 flex flex-wrap gap-2">
              <Badge>{idea.relatedPerp}</Badge>
              <Badge variant="secondary">prediction hedge</Badge>
            </div>
            <h4 className="text-sm font-semibold text-pulse-fg">{idea.title}</h4>
            <p className="mt-1 text-sm text-pulse-muted">{idea.rationale}</p>
            <p className="mt-2 text-xs text-pulse-muted/80">{idea.riskNote}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
