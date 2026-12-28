"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function LandingPage() {
  const { t } = useTranslation();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-12">
        <section className="rounded-[2rem] border border-line bg-surface p-8 shadow-[var(--shadow)] md:p-12">
          <p className="text-sm font-medium text-accent">{t("brand.name")}</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            {t("landing.heroTitle")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            {t("brand.tagline")}
          </p>
          <p className="mt-3 max-w-2xl leading-8 text-muted">{t("landing.heroBody")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 font-medium text-white"
            >
              {t("landing.ctaPrimary")}
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line px-6 font-medium"
            >
              {t("landing.ctaSecondary")}
            </Link>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["landing.featureCalendarTitle", "landing.featureCalendarBody"],
            ["landing.featureLogTitle", "landing.featureLogBody"],
            ["landing.featureInsightTitle", "landing.featureInsightBody"],
          ].map(([title, body]) => (
            <article
              key={title}
              className="rounded-3xl border border-line bg-surface p-6"
            >
              <h2 className="text-lg font-semibold">{t(title)}</h2>
              <p className="mt-2 leading-7 text-muted">{t(body)}</p>
            </article>
          ))}
        </section>
        <p className="mt-8 text-sm text-muted">{t("landing.disclaimer")}</p>
      </main>
    </>
  );
}
