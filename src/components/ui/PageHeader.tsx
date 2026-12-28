"use client";

import { usePathname } from "next/navigation";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { sectionFromPath } from "@/lib/theme/sections";

export function PageHeader({ titleKey }: { titleKey: string }) {
  const pathname = usePathname();
  const section = sectionFromPath(pathname);
  void titleKey;
  return <SectionBanner section={section} />;
}
