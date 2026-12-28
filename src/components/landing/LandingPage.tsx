"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SoftIcon } from "@/components/ui/SoftIcon";

const FEATURES = [
  ["landing.featureCalendarTitle", "landing.featureCalendarBody", "pink", "📅"],
  ["landing.featureLogTitle", "landing.featureLogBody", "mint", "💗"],
  ["landing.featureReliefTitle", "landing.featureReliefBody", "peach", "♨️"],
  ["landing.featureMoodTitle", "landing.featureMoodBody", "lavender", "🌸"],
  ["landing.featureInsightTitle", "landing.featureInsightBody", "mint", "📈"],
  ["landing.featureCareTitle", "landing.featureCareBody", "pink", "🔔"],
] as const;

export function LandingPage() {
  const { t } = useTranslation();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10">
        <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-medium text-accent">{t("brand.tagline")}</p>
            <h1 className="font-display mt-3 text-5xl font-semibold tracking-tight md:text-7xl">
              {t("landing.heroTitle")}
              <span className="ms-2 text-accent">♡</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
              {t("landing.heroLead")}
            </p>
            <div className="mt-6 inline-flex rounded-full bg-accent-soft px-5 py-2 text-sm font-medium text-accent-strong">
              {t("landing.heroBody")}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="btn-primary">
                {t("landing.ctaPrimary")} →
              </Link>
              <Link href="/login" className="btn-ghost">
                {t("landing.ctaSecondary")}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -start-6 top-10 h-24 w-24 rounded-full bg-lavender/70 blur-2xl" />
            <div className="absolute -end-4 bottom-8 h-28 w-28 rounded-full bg-mint/70 blur-2xl" />
            <div className="soft-card relative rounded-[2.4rem] p-4">
              <div className="rounded-[2rem] bg-linear-to-b from-accent-soft to-surface p-5">
                <p className="font-display text-2xl font-semibold">
                  {t("brand.name")} <span className="text-accent">♡</span>
                </p>
                <p className="mt-1 text-sm text-muted">{t("brand.tagline")}</p>
                <p className="mt-5 text-lg font-semibold">{t("landing.previewHello")}</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {FEATURES.map(([title, , tone, icon]) => (
                    <div key={title} className="rounded-2xl bg-surface/90 p-3 text-center">
                      <div className="flex justify-center">
                        <SoftIcon tone={tone} size="sm">{icon}</SoftIcon>
                      </div>
                      <p className="mt-2 text-[11px] leading-4">{t(title)}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl bg-surface p-4">
                  <p className="text-sm font-semibold">{t("landing.previewTip")}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{t("landing.previewTipBody")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(([title, body, tone, icon]) => (
            <article key={title} className="text-center">
              <div className="flex justify-center">
                <SoftIcon tone={tone}>{icon}</SoftIcon>
              </div>
              <h2 className="mt-4 text-lg font-semibold">{t(title)}</h2>
              <p className="mt-2 leading-7 text-muted">{t(body)}</p>
            </article>
          ))}
        </section>

        <section className="mt-12 grid grid-cols-2 gap-4 border-t border-line pt-8 text-center text-sm md:grid-cols-4">
          {["landing.valueGentle", "landing.valueInformed", "landing.valueEmpowering", "landing.valuePhase"].map(
            (key) => (
              <p key={key} className="font-medium text-accent-strong">
                {t(key)}
              </p>
            ),
          )}
        </section>
        <p className="mt-8 text-sm text-muted">{t("landing.disclaimer")}</p>
      </main>
    </>
  );
}
