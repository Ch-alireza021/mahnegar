"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { useLocaleController } from "@/components/providers/LocaleProvider";
import { defaultCalendarForLocale } from "@/types/domain";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const { t } = useTranslation();
  const router = useRouter();
  const { locale } = useLocaleController();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    try {
      if (mode === "register") {
        if (password.length < 8) {
          setError(t("errors.passwordShort"));
          return;
        }
        if (password !== confirmPassword) {
          setError(t("errors.passwordMismatch"));
          return;
        }

        const response = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            password,
            locale,
            calendar: defaultCalendarForLocale(locale),
          }),
        });

        if (!response.ok) {
          const payload = (await response.json()) as { error?: string };
          setError(t(`errors.${payload.error ?? "generic"}`));
          return;
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(t("errors.invalidCredentials"));
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError(t("errors.network"));
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <form
          onSubmit={(event) => void onSubmit(event)}
          className="rounded-[2rem] border border-line bg-surface p-8 shadow-[var(--shadow)]"
        >
          <h1 className="text-2xl font-semibold">
            {mode === "login" ? t("auth.loginTitle") : t("auth.registerTitle")}
          </h1>
          <div className="mt-6 space-y-4">
            {mode === "register" ? (
              <label className="block">
                <span className="mb-1 block text-sm">{t("auth.name")}</span>
                <input
                  name="name"
                  required
                  className="h-12 w-full rounded-2xl border border-line bg-background px-4"
                />
              </label>
            ) : null}
            <label className="block">
              <span className="mb-1 block text-sm">{t("auth.email")}</span>
              <input
                name="email"
                type="email"
                required
                className="h-12 w-full rounded-2xl border border-line bg-background px-4"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm">{t("auth.password")}</span>
              <input
                name="password"
                type="password"
                required
                className="h-12 w-full rounded-2xl border border-line bg-background px-4"
              />
            </label>
            {mode === "register" ? (
              <label className="block">
                <span className="mb-1 block text-sm">{t("auth.confirmPassword")}</span>
                <input
                  name="confirmPassword"
                  type="password"
                  required
                  className="h-12 w-full rounded-2xl border border-line bg-background px-4"
                />
              </label>
            ) : null}
          </div>
          {error ? <p className="mt-4 text-sm text-accent-strong">{error}</p> : null}
          <button
            type="submit"
            disabled={pending}
            className="mt-6 h-12 w-full rounded-full bg-accent font-medium text-white disabled:opacity-60"
          >
            {pending
              ? t("common.loading")
              : mode === "login"
                ? t("auth.loginAction")
                : t("auth.registerAction")}
          </button>
          <p className="mt-4 text-sm text-muted">
            {mode === "login" ? t("auth.noAccount") : t("auth.hasAccount")}{" "}
            <Link
              href={mode === "login" ? "/register" : "/login"}
              className="font-medium text-accent"
            >
              {mode === "login" ? t("nav.register") : t("nav.login")}
            </Link>
          </p>
        </form>
      </main>
    </>
  );
}
