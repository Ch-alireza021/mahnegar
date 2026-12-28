"use client";

import { useTranslation } from "react-i18next";

export function PageHeader({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation();
  return <h1 className="text-2xl font-semibold">{t(titleKey)}</h1>;
}
