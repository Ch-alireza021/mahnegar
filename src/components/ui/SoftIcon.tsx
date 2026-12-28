type Tone = "pink" | "mint" | "lavender" | "peach";

const TONES: Record<Tone, string> = {
  pink: "bg-accent-soft text-accent-strong",
  mint: "bg-mint-soft text-fertile",
  lavender: "bg-lavender-soft text-foreground",
  peach: "bg-peach-soft text-accent-strong",
};

export function SoftIcon({
  tone,
  size = "md",
  children,
}: {
  tone: Tone;
  size?: "sm" | "md";
  children: React.ReactNode;
}) {
  const box = size === "sm" ? "h-10 w-10 text-lg" : "h-14 w-14 text-2xl";
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full shadow-[var(--shadow-soft)] ${box} ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
