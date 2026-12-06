"use client";

import { useEffect, useState } from "react";

const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

/** Records this visit and shows the running total. */
export default function HitCounter() {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/site-stats", { method: "POST", keepalive: true }).catch(
      () => {},
    );

    const load = async (retry = true) => {
      try {
        const response = await fetch("/api/site-stats", { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as {
          visits?: { total?: number | null };
        };
        const value = data.visits?.total;
        if (cancelled) return;
        if (typeof value === "number") setTotal(value);
        else if (retry) window.setTimeout(() => load(false), 5_000);
      } catch {
        if (retry && !cancelled) window.setTimeout(() => load(false), 5_000);
      }
    };

    load();
    const id = window.setInterval(load, REFRESH_INTERVAL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      {total === null ? "–" : new Intl.NumberFormat("en-US").format(total)}
    </span>
  );
}
