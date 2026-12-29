"use client";

import { FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/components/providers/ToastProvider";
import { ChoiceCard } from "@/components/ui/ChoiceCard";
import { HotWaterBottleIcon } from "@/components/ui/HotWaterBottleIcon";
import { useMaturePalette } from "@/hooks/useMaturePalette";
import { getResponseErrorKey } from "@/lib/http/responseError";
import {
  FLOW_EMOJI,
  MOOD_EMOJI,
  PERIOD_EMOJI,
  SYMPTOM_EMOJI,
} from "@/lib/theme/sections";
import {
  FLOW_LEVELS,
  MOODS,
  PERIOD_STATUSES,
  SYMPTOMS,
  type DailyLog,
  type FlowLevel,
  type Mood,
  type PeriodStatus,
  type Symptom,
} from "@/types/domain";

type Props = {
  date: string;
  onSaved?: () => void;
};

export function DailyLogForm({ date, onSaved }: Props) {
  const { t } = useTranslation();
  const showToast = useToast();
  const mature = useMaturePalette();
  const [periodStatus, setPeriodStatus] = useState<PeriodStatus>("none");
  const [flow, setFlow] = useState<FlowLevel | "">("");
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [mood, setMood] = useState<Mood | "">("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    void fetch(`/api/logs?date=${date}`)
      .then((response) => response.json())
      .then((payload: { log: DailyLog | null }) => {
        setPeriodStatus(payload.log?.periodStatus ?? "none");
        setFlow(payload.log?.flow ?? "");
        setSymptoms(payload.log?.symptoms ?? []);
        setMood(payload.log?.mood ?? "");
        setNotes(payload.log?.notes ?? "");
      });
  }, [date]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const response = await fetch("/api/logs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          periodStatus,
          flow: periodStatus === "none" ? null : flow || null,
          symptoms,
          mood: mood || null,
          notes: notes.trim() || null,
        }),
      });
      if (!response.ok) {
        showToast({ variant: "error", message: t(await getResponseErrorKey(response)) });
        return;
      }
    } catch {
      showToast({ variant: "error", message: t("errors.network") });
      return;
    }
    showToast({ variant: "success", message: t("log.saved") });
    onSaved?.();
  }

  async function onDelete() {
    if (!window.confirm(t("log.confirmDelete"))) {
      return;
    }
    try {
      const response = await fetch(`/api/logs?date=${date}`, { method: "DELETE" });
      if (!response.ok) {
        showToast({ variant: "error", message: t(await getResponseErrorKey(response)) });
        return;
      }
    } catch {
      showToast({ variant: "error", message: t("errors.network") });
      return;
    }
    setPeriodStatus("none");
    setFlow("");
    setSymptoms([]);
    setMood("");
    setNotes("");
    showToast({ variant: "success", message: t("log.deleted") });
    onSaved?.();
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} className="soft-card space-y-6 rounded-[2rem] p-5">
      <fieldset>
        <legend className="mb-3 text-lg font-bold">{t("log.periodStatus")}</legend>
        <div className="grid grid-cols-2 gap-3">
          {PERIOD_STATUSES.map((status) => (
            <ChoiceCard
              key={status}
              icon={mature ? undefined : PERIOD_EMOJI[status]}
              label={t(`periodStatus.${status}`)}
              selected={periodStatus === status}
              onClick={() => setPeriodStatus(status)}
            />
          ))}
        </div>
      </fieldset>

      {periodStatus !== "none" ? (
        <fieldset>
          <legend className="mb-3 text-lg font-bold">{t("log.flow")}</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {FLOW_LEVELS.map((level) => (
              <ChoiceCard
                key={level}
                icon={mature ? undefined : FLOW_EMOJI[level]}
                label={t(`flow.${level}`)}
                selected={flow === level}
                onClick={() => setFlow(level)}
              />
            ))}
          </div>
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="mb-3 text-lg font-bold">{t("log.symptoms")}</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SYMPTOMS.map((symptom) => (
            <ChoiceCard
              key={symptom}
              icon={
                mature
                  ? undefined
                  : symptom === "abdominal_pain"
                    ? <HotWaterBottleIcon />
                    : SYMPTOM_EMOJI[symptom]
              }
              label={t(`symptoms.${symptom}`)}
              selected={symptoms.includes(symptom)}
              onClick={() =>
                setSymptoms((current) =>
                  current.includes(symptom)
                    ? current.filter((item) => item !== symptom)
                    : [...current, symptom],
                )
              }
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-lg font-bold">{t("log.mood")}</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {MOODS.map((item) => (
            <ChoiceCard
              key={item}
              icon={mature ? undefined : MOOD_EMOJI[item]}
              label={t(`mood.${item}`)}
              selected={mood === item}
              onClick={() => setMood(item)}
            />
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block text-lg font-bold">
          {mature ? t("log.notes") : `📝 ${t("log.notes")}`}
        </span>
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder={t("log.notesPlaceholder")}
          className="min-h-24 w-full rounded-2xl border border-line bg-background px-4 py-3"
        />
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button type="submit" className="btn-primary">
          {mature ? t("log.save") : `💾 ${t("log.save")}`}
        </button>
        <button type="button" onClick={() => void onDelete()} className="h-12 rounded-full border border-line px-6">
          {t("log.delete")}
        </button>
      </div>
    </form>
  );
}
