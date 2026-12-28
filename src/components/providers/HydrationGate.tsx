"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

export function HydrationGate({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return <p className="p-8 text-muted">{t("common.loading")}</p>;
  }

  return children;
}
