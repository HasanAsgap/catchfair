// Demo store for Round 1: seed data + browser localStorage persistence.
// Round 2 replaces this with the Amplify Data API (PostgreSQL via
// PostgREST) behind the same function names, so pages do not change.
"use client";

import { useEffect, useState } from "react";
import { SEED_CATCHES, type CatchItem } from "./data";

const KEY = "catchfair-catches-v1";

function load(): CatchItem[] {
  if (typeof window === "undefined") return SEED_CATCHES;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return SEED_CATCHES;
    const parsed = JSON.parse(raw) as CatchItem[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_CATCHES;
  } catch {
    return SEED_CATCHES;
  }
}

function save(items: CatchItem[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // storage full or unavailable — demo keeps working in memory
  }
}

export function useCatches() {
  const [catches, setCatches] = useState<CatchItem[]>(SEED_CATCHES);

  useEffect(() => {
    setCatches(load());
  }, []);

  const update = (next: CatchItem[]) => {
    setCatches(next);
    save(next);
  };

  const addCatch = (item: CatchItem) => update([item, ...catches]);

  const reserve = (id: string) =>
    update(
      catches.map((c) =>
        c.id === id && c.status === "available"
          ? { ...c, status: "reserved" as const }
          : c,
      ),
    );

  return { catches, addCatch, reserve };
}
