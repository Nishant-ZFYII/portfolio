interface MetricItem {
  label: string;
  value: string;
  note?: string;
}

export function MetricStrip({ items }: { items: MetricItem[] }) {
  return (
    <div className="not-prose my-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-fd-border bg-fd-card px-3.5 py-3"
        >
          <div className="font-mono text-xs uppercase tracking-wider text-fd-muted-foreground">
            {item.label}
          </div>
          <div className="mt-1 font-mono text-lg font-semibold text-fd-foreground">
            {item.value}
          </div>
          {item.note && (
            <div className="mt-1 text-xs text-fd-muted-foreground leading-snug">
              {item.note}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
