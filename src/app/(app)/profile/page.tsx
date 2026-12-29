"use client";

import { FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/components/providers/ToastProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { useInsights } from "@/hooks/useInsights";
import { useMaturePalette } from "@/hooks/useMaturePalette";
import { getResponseErrorKey } from "@/lib/http/responseError";
import { labelWithEmoji } from "@/lib/theme/sections";

export default function ProfilePage() {
  const { t } = useTranslation();
  const showToast = useToast();
  const mature = useMaturePalette();
  const { data, loading, reload } = useInsights();
  const [name, setName] = useState("");
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);

  useEffect(() => {
    if (!data) return;
    setName(data.user.name);
    setCycleLength(data.user.cycleLength);
    setPeriodLength(data.user.periodLength);
  }, [data]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const response = await fetch("/api/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, cycleLength, periodLength }),
      });
      if (!response.ok) {
        showToast({ variant: "error", message: t(await getResponseErrorKey(response)) });
        return;
      }
    } catch {
      showToast({ variant: "error", message: t("errors.network") });
      return;
    }
    showToast({ variant: "success", message: t("profile.saved") });
    await reload();
  }

  if (loading || !data) {
    return <p>{t("common.loading")}</p>;
  }

  return (
    <div className="space-y-6">
      <PageHeader titleKey="profile.title" />
      <form onSubmit={(event) => void onSubmit(event)} className="soft-card max-w-lg space-y-4 rounded-[2rem] p-6">
        <label className="block">
          <span className="mb-1 block text-sm">{labelWithEmoji(!mature, "🌸", t("profile.name"))}</span>
          <input value={name} onChange={(event) => setName(event.target.value)} className="h-12 w-full rounded-2xl border border-line bg-background px-4" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm">{t("profile.email")}</span>
          <input value={data.user.email} disabled className="h-12 w-full rounded-2xl border border-line bg-background px-4 opacity-70" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm">{t("profile.cycleLength")}</span>
          <input type="number" min={21} max={45} value={cycleLength} onChange={(event) => setCycleLength(Number(event.target.value))} className="h-12 w-full rounded-2xl border border-line bg-background px-4" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm">{t("profile.periodLength")}</span>
          <input type="number" min={2} max={10} value={periodLength} onChange={(event) => setPeriodLength(Number(event.target.value))} className="h-12 w-full rounded-2xl border border-line bg-background px-4" />
        </label>
        <button type="submit" className="btn-primary">
          {t("profile.save")}
        </button>
      </form>
    </div>
  );
}
