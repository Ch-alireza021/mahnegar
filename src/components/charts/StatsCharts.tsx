"use client";

import { useTranslation } from "react-i18next";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDateLabel } from "@/hooks/useDateLabel";

type Props = {
  symptoms: { key: string; count: number }[];
  moods: { key: string; count: number }[];
  flow: { date: string; value: number; flow: string | null }[];
};

export function StatsCharts({ symptoms, moods, flow }: Props) {
  const { t } = useTranslation();
  const formatDate = useDateLabel();

  const symptomData = symptoms.map((item) => ({
    name: t(`symptoms.${item.key}`),
    count: item.count,
  }));
  const moodData = moods.map((item) => ({
    name: t(`mood.${item.key}`),
    count: item.count,
  }));
  const flowData = flow.map((item) => ({
    name: formatDate(item.date),
    value: item.value,
    label: item.flow ? t(`flow.${item.flow}`) : "",
  }));

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-line bg-surface p-4">
        <h2 className="mb-4 font-semibold">{t("stats.topSymptoms")}</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={symptomData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide={symptomData.length > 4} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" name={t("stats.count")} fill="#c45c7a" radius={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="rounded-[2rem] border border-line bg-surface p-4">
        <h2 className="mb-4 font-semibold">{t("stats.moodTrend")}</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" name={t("stats.count")} fill="#5fa392" radius={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="rounded-[2rem] border border-line bg-surface p-4">
        <h2 className="mb-4 font-semibold">{t("stats.flowTrend")}</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={flowData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis domain={[1, 5]} allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="value" name={t("stats.flowTrend")} stroke="#d4a054" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
