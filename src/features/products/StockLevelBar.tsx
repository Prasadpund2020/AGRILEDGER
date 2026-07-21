interface StockLevelBarProps {
  stock: number;
  threshold: number;
  unit: string;
}

export function StockLevelBar({ stock, threshold, unit }: StockLevelBarProps) {
  const percentage = Math.min((stock / (threshold * 2)) * 100, 100);
  const low = stock <= threshold;
  const critical = stock <= threshold * 0.55;
  const barColor = critical ? "bg-red-500" : low ? "bg-amber-500" : "bg-primary";
  const textColor = critical ? "text-red-600" : low ? "text-amber-600" : "text-muted-foreground";

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Stock</span>
        <span className={`font-mono font-semibold ${textColor}`}>
          {stock} {unit}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
