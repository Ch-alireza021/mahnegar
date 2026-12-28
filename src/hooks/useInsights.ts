"use client";

import { useCallback, useEffect, useState } from "react";
import type { CycleInsights } from "@/lib/cycle/insights";
import type { DailyLog, UserProfile } from "@/types/domain";

export type InsightsPayload = {
  user: UserProfile;
  logs: DailyLog[];
  insights: CycleInsights;
  stats: {
    symptoms: { key: string; count: number }[];
    moods: { key: string; count: number }[];
    flow: { date: string; value: number; flow: string | null }[];
  };
};

export function useInsights() {
  const [data, setData] = useState<InsightsPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/insights");
      if (!response.ok) {
        setError("unauthorized");
        return;
      }
      setData((await response.json()) as InsightsPayload);
      setError(null);
    } catch {
      setError("network");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { data, error, loading, reload };
}
