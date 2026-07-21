import { useCallback, useState } from "react";
import type { ComponentType } from "react";
import { AppHeader } from "../components/layout/AppHeader";
import { AppSidebar } from "../components/layout/AppSidebar";
import { CreditLedgerPage } from "../features/credit/CreditLedgerPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { FarmersPage } from "../features/farmers/FarmersPage";
import { InventoryPage } from "../features/inventory/InventoryPage";
import { ProductsPage } from "../features/products/ProductsPage";
import { ReportsPage } from "../features/reports/ReportsPage";
import { SalesPage } from "../features/sales/SalesPage";
import { SuppliersPage } from "../features/suppliers/SuppliersPage";

const pages: Record<string, ComponentType> = {
  Dashboard: DashboardPage,
  Farmers: FarmersPage,
  Products: ProductsPage,
  Sales: SalesPage,
  "Credit Ledger": CreditLedgerPage,
  Inventory: InventoryPage,
  Suppliers: SuppliersPage,
  Reports: ReportsPage,
};

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleNavigate = useCallback((pageId: string) => {
    setActivePage(pageId);
    setMobileNavOpen(false);
  }, []);

  const ActivePage = pages[activePage] ?? DashboardPage;

  return (
    <div className="flex h-screen overflow-hidden bg-background font-sans">
      <AppSidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        mobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader page={activePage} onOpenMobileNav={() => setMobileNavOpen(true)} />
        <ActivePage />
      </div>
    </div>
  );
}
