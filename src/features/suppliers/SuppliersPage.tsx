import { Plus, Truck } from "lucide-react";
import { EmptyState } from "../../components/shared/EmptyState";
import { PageHeader } from "../../components/shared/PageHeader";
import { suppliersRepository } from "../../services/repositories";
import { SupplierCard } from "./SupplierCard";

export function SuppliersPage() {
  const suppliers = suppliersRepository.list();

  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
      <PageHeader
        eyebrow="Catalog & Supply"
        title="Suppliers"
        description="Distributor contacts, payables, and recent purchase orders."
        actionLabel="Add supplier"
        actionIcon={Plus}
      />
      {suppliers.length ? (
        <section className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {suppliers.map((supplier, index) => (
            <SupplierCard key={supplier.id} supplier={supplier} index={index} />
          ))}
        </section>
      ) : (
        <EmptyState icon={Truck} title="No suppliers" description="Add your first distributor to get started." />
      )}
    </main>
  );
}
