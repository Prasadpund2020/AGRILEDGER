import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
  /** Stable identifier used for routing/state; label may change with i18n. */
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavigationSection {
  id: string;
  title: string;
  items: NavigationItem[];
}

export const navigationSections: NavigationSection[] = [
  {
    id: "overview",
    title: "Overview",
    items: [
      { id: "Dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "Reports", label: "Reports", icon: BarChart3 },
    ],
  },
  {
    id: "operations",
    title: "Operations",
    items: [
      { id: "Sales", label: "Sales", icon: ShoppingCart, badge: "3" },
      { id: "Farmers", label: "Farmers", icon: Users },
      { id: "Credit Ledger", label: "Credit Ledger", icon: CreditCard },
    ],
  },
  {
    id: "catalog",
    title: "Catalog & Supply",
    items: [
      { id: "Products", label: "Products", icon: Package },
      { id: "Inventory", label: "Inventory", icon: Warehouse },
      { id: "Suppliers", label: "Suppliers", icon: Truck },
    ],
  },
];

export const allNavigationItems: NavigationItem[] = navigationSections.flatMap(
  (section) => section.items,
);
