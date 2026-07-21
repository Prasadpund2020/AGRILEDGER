interface CreditUtilizationBarProps {
  used: number;
  limit: number;
  overdue: boolean;
}

export function CreditUtilizationBar({ used, limit, overdue }: CreditUtilizationBarProps) {
  const percentage = Math.min(Math.round((used / limit) * 100), 100);
  const barColor = overdue ? "bg-red-500" : percentage > 75 ? "bg-amber-500" : "bg-primary";

  return (
    <div className="min-w-28">
      <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
        <span>{percentage}% used</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
