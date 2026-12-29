import type { ReactNode } from "react";

export function ChoiceCard({
  icon,
  label,
  selected,
  onClick,
}: {
  icon?: ReactNode;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-[1.5rem] border px-3 py-3 text-center transition ${
        selected
          ? "border-accent bg-accent-soft shadow-[var(--shadow-soft)]"
          : "border-line bg-surface/90 hover:bg-accent-soft/50"
      }`}
    >
      {icon ? (
        <span className="flex h-10 items-center justify-center text-3xl leading-none" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="text-sm font-semibold">{label}</span>
    </button>
  );
}
