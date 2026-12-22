export function LoadingProgress({
  value = 0,
  label = 'Loading',
  showValue = true,
  className = '',
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={`w-full max-w-[220px] ${className}`}>
      <div className="mb-2 flex items-center justify-between gap-3 text-[11px] font-semibold tracking-[0.14em] uppercase">
        <span className="text-fg-muted">{label}</span>
        {showValue ? (
          <span className="font-mono text-fg tabular-nums">{clamped}%</span>
        ) : null}
      </div>

      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        className="relative h-1.5 w-full overflow-hidden rounded-full border border-border bg-surface/80"
      >
        <div
          style={{ transform: `scaleX(${clamped / 100})` }}
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-tertiary via-secondary to-[#38BDF8] transition-transform duration-150 ease-out motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}
