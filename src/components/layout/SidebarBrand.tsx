import { Sprout } from "lucide-react";

export function SidebarBrand() {
  return (
    <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400 text-emerald-950">
        <Sprout size={20} />
      </span>
      <div>
        <p className="font-display font-bold leading-tight">AgriLedger</p>
        <p className="text-[10px] font-bold tracking-[0.16em] text-emerald-300">DEALER ERP</p>
      </div>
    </div>
  );
}
