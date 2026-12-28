"use client";

import { FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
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
  const [periodStatus, setPeriodStatus] = useState<PeriodStatus>("none");
  const [flow, setFlow] = useState<FlowLevel | "">("");
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [mood, setMood] = useState<Mood | "">("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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
    setError(null);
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
      const payload = (await response.json()) as { error?: string };
      setError(t(`errors.${payload.error ?? "generic"}`));
      return;
    }
    setMessage(t("log.saved"));
    onSaved?.();
  }

  async function onDelete() {
    if (!window.confirm(t("log.confirmDelete"))) {
      return;
    }
    await fetch(`/api/logs?date=${date}`, { method: "DELETE" });
    setPeriodStatus("none");
    setFlow("");
    setSymptoms([]);
    setMood("");
    setNotes("");
    setMessage(t("log.deleted"));
    onSaved?.();
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} className="space-y-5 rounded-[2rem] border border-line bg-surface p-5">
      <fieldset>
        <legend className="mb-2 font-medium">{t("log.periodStatus")}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PERIOD_STATUSES.map((status) => (
            <label key={status} className="flex items-center gap-2 rounded-2xl border border-line px-3 py-2">
              <input
                type="radio"
                name="periodStatus"
                checked={periodStatus === status}
                onChange={() => setPeriodStatus(status)}
              />
              {t(`periodStatus.${status}`)}
            </label>
          ))}
        </div>
      </fieldset>

      {periodStatus !== "none" ? (
        <fieldset>
          <legend className="mb-2 font-medium">{t("log.flow")}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {FLOW_LEVELS.map((level) => (
              <label key={level} className="flex items-center gap-2 rounded-2xl border border-line px-3 py-2">
                <input
                  type="radio"
                  name="flow"
                  checked={flow === level}
                  onChange={() => setFlow(level)}
                />
                {t(`flow.${level}`)}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="mb-2 font-medium">{t("log.symptoms")}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SYMPTOMS.map((symptom) => (
            <label key={symptom} className="flex items-center gap-2 rounded-2xl border border-line px-3 py-2">
              <input
                type="checkbox"
                checked={symptoms.includes(symptom)}
                onChange={() =>
                  setSymptoms((current) =>
                    current.includes(symptom)
                      ? current.filter((item) => item !== symptom)
                      : [...current, symptom],
                  )
                }
              />
              {t(`symptoms.${symptom}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-medium">{t("log.mood")}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {MOODS.map((item) => (
            <label key={item} className="flex items-center gap-2 rounded-2xl border border-line px-3 py-2">
              <input
                type="radio"
                name="mood"
                checked={mood === item}
                onChange={() => setMood(item)}
              />
              {t(`mood.${item}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-1 block font-medium">{t("log.notes")}</span>
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder={t("log.notesPlaceholder")}
          className="min-h-24 w-full rounded-2xl border border-line bg-background px-4 py-3"
        />
      </label>

      {error ? <p className="text-sm text-accent-strong">{error}</p> : null}
      {message ? <p className="text-sm text-fertile">{message}</p> : null}

      <div className="flex flex-col gap-2 sm:flex-row">
        <button type="submit" className="h-12 rounded-full bg-accent px-6 font-medium text-white">
          {t("log.save")}
        </button>
        <button type="button" onClick={() => void onDelete()} className="h-12 rounded-full border border-line px-6">
          {t("log.delete")}
        </button>
      </div>
    </form>
  );
}
