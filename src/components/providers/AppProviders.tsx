"use client";

import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n/config";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { CalendarProvider } from "@/components/providers/CalendarProvider";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <I18nextProvider i18n={i18n}>
        <LocaleProvider>
          <CalendarProvider>{children}</CalendarProvider>
        </LocaleProvider>
      </I18nextProvider>
    </AuthProvider>
  );
}
