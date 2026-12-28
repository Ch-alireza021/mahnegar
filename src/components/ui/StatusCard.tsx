export function StatusCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <article className="soft-card rounded-[1.6rem] p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-xl font-semibold">{value}</p>
    </article>
  );
}
