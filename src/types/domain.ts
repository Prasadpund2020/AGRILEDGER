export type PaymentStatus = "paid" | "credit" | "partial";
export type FarmerStatus = "active" | "overdue" | "new";

export interface DealerProfile {
  name: string;
  initials: string;
  storeName: string;
  location: string;
}

export interface NavItem {
  label: string;
  badge?: string;
}

export interface Metric {
  label: string;
  value: string;
  detail: string;
  trend: "up" | "down" | "neutral";
  tone: "green" | "amber" | "blue" | "red";
}

export interface SalesDataPoint {
  day: string;
  sales: number;
  credit: number;
}

export interface Transaction {
  id: string;
  farmer: string;
  product: string;
  amount: number;
  status: PaymentStatus;
  time: string;
}

export interface StockItem {
  name: string;
  stock: number;
  threshold: number;
  unit: string;
}

export interface Farmer {
  id: string;
  name: string;
  village: string;
  phone: string;
  landAcres: number;
  crops: string[];
  creditUsed: number;
  creditLimit: number;
  status: FarmerStatus;
  lastPurchase: string;
  lastDate: string;
}

export type ProductCategory = "Fertilizer" | "Seeds" | "Pesticide" | "Equipment";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  unit: string;
  threshold: number;
}

export interface Sale {
  id: string;
  farmer: string;
  items: string;
  total: number;
  status: PaymentStatus;
  date: string;
}

export interface CreditEntry {
  id: string;
  farmer: string;
  village: string;
  outstanding: number;
  creditLimit: number;
  overdue: boolean;
  lastPayment: string;
}

export interface Supplier {
  id: string;
  name: string;
  company: string;
  phone: string;
  category: ProductCategory;
  payable: number;
  lastOrder: string;
}

export interface MonthlySummary {
  month: string;
  revenue: number;
  credit: number;
}
