import { Plus, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { farmersRepository } from "../../services/repositories";
import type { FarmerStatus } from "../../types/domain";
import { FarmerCard } from "./FarmerCard";

const filters: Array<{ label: string; value: FarmerStatus | "all" }> = [
  { label: "All farmers", value: "all" }, { label: "Active", value: "active" },
  { label: "Overdue", value: "overdue" }, { label: "New", value: "new" },
];

export function FarmersPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FarmerStatus | "all">("all");
  const visibleFarmers = useMemo(() => farmersRepository.list().filter((farmer) => (filter === "all" || farmer.status === filter) && `${farmer.name} ${farmer.village}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);
  return <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6"><div className="mb-5 flex flex-col justify-between gap-4 sm:mb-6 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold text-primary sm:text-sm">CUSTOMER DIRECTORY</p><h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Farmers</h1><p className="mt-1 text-sm text-muted-foreground">Manage credit relationships and purchase activity.</p></div><button className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 active:scale-[0.98]"><Plus size={16} />Add farmer</button></div>
    <section aria-label="Farmer filters" className="mb-5 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"><label className="relative flex-1"><span className="sr-only">Search farmers</span><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Search farmer or village" /></label>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Filter farmers">{filters.map(({ label, value }) => <button key={value} onClick={() => setFilter(value)} className={filter === value ? "rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground" : "rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted"}>{label}</button>)}</div></section>
    <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground"><Users size={16} />{visibleFarmers.length} farmers found</p>
    {visibleFarmers.length ? <section className="grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">{visibleFarmers.map((farmer, index) => <FarmerCard key={farmer.id} farmer={farmer} index={index} />)}</section> : <section className="rounded-2xl border border-dashed border-border bg-card p-8 text-center sm:p-12"><Users className="mx-auto text-muted-foreground" size={28} /><h2 className="mt-3 font-semibold">No farmers found</h2><p className="mt-1 text-sm text-muted-foreground">Try a different name, village, or status filter.</p></section>}
  </main>;
}
