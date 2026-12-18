export function ProgressBar({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const safe = Math.min(100, Math.max(0, value));
  return (
    <div
      className={`progress-track ${className ?? ''}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safe}
    >
      <div className="progress-fill" style={{ width: `${safe}%` }} />
    </div>
  );
}
