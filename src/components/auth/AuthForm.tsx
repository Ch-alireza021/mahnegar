"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { useLocaleController } from "@/components/providers/LocaleProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { getResponseErrorKey } from "@/lib/http/responseError";
import { defaultCalendarForLocale } from "@/types/domain";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const { t } = useTranslation();
  const router = useRouter();
  const { locale } = useLocaleController();
  const showToast = useToast();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    try {
      if (mode === "register") {
        if (password.length < 8) {
          showToast({ variant: "error", message: t("errors.passwordShort") });
          return;
        }
        if (password !== confirmPassword) {
          showToast({ variant: "error", message: t("errors.passwordMismatch") });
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
          showToast({ variant: "error", message: t(await getResponseErrorKey(response)) });
          return;
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        showToast({ variant: "error", message: t("errors.invalidCredentials") });
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      showToast({ variant: "error", message: t("errors.network") });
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
          className="soft-card rounded-[2rem] p-8"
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
          <button
            type="submit"
            disabled={pending}
            className="btn-primary mt-6 w-full disabled:opacity-60"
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
