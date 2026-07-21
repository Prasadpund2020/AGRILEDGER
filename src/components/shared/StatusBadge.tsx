import { CheckCircle2, Clock3, AlertCircle } from "lucide-react";
import type { FarmerStatus, PaymentStatus } from "../../types/domain";

const paymentStyles: Record<PaymentStatus, { label: string; className: string; Icon: typeof CheckCircle2 }> = {
  paid: { label: "Paid", className: "bg-emerald-50 text-emerald-700", Icon: CheckCircle2 },
  credit: { label: "Credit", className: "bg-amber-50 text-amber-700", Icon: Clock3 },
  partial: { label: "Partial", className: "bg-blue-50 text-blue-700", Icon: AlertCircle },
};

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  const { label, className, Icon } = paymentStyles[status];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${className}`}><Icon size={11} />{label}</span>;
}

export function FarmerStatusBadge({ status }: { status: FarmerStatus }) {
  const labels: Record<FarmerStatus, string> = { active: "Active", overdue: "Overdue", new: "New" };
  const classes: Record<FarmerStatus, string> = { active: "bg-emerald-50 text-emerald-700", overdue: "bg-red-50 text-red-700", new: "bg-blue-50 text-blue-700" };
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${classes[status]}`}>{labels[status]}</span>;
}
