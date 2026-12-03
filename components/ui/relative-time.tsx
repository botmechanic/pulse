"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNowStrict } from "date-fns";

/** Formats relative time only after mount to avoid prerender Date.now() errors. */
export function RelativeTime({
  unixSeconds,
  addSuffix = true,
}: {
  unixSeconds: number;
  addSuffix?: boolean;
}) {
  const [label, setLabel] = useState<string>("—");

  useEffect(() => {
    setLabel(
      formatDistanceToNowStrict(new Date(unixSeconds * 1000), { addSuffix }),
    );
  }, [unixSeconds, addSuffix]);

  return <span>{label}</span>;
}
