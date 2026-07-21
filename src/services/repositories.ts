import {
  creditEntries,
  dealer,
  farmers,
  lowStockItems,
  metrics,
  monthlySummaries,
  products,
  sales,
  suppliers,
  transactions,
  weeklySales,
} from "../data/mock-data";
import type {
  CreditEntry,
  DealerProfile,
  Farmer,
  Metric,
  MonthlySummary,
  Product,
  Sale,
  SalesDataPoint,
  StockItem,
  Supplier,
  Transaction,
} from "../types/domain";

/**
 * Repository interfaces form the data boundary of the UI.
 * Swapping the mock implementations for HTTP-backed ones is the only
 * change needed when the backend API is ready.
 */

export interface DashboardRepository {
  getDealer(): DealerProfile;
  getMetrics(): Metric[];
  getWeeklySales(): SalesDataPoint[];
  getTransactions(): Transaction[];
  getLowStock(): StockItem[];
}

export interface FarmersRepository {
  list(): Farmer[];
}

export interface ProductsRepository {
  list(): Product[];
}

export interface SalesRepository {
  list(): Sale[];
}

export interface CreditRepository {
  list(): CreditEntry[];
}

export interface SuppliersRepository {
  list(): Supplier[];
}

export interface ReportsRepository {
  getMonthlySummaries(): MonthlySummary[];
}

export const dashboardRepository: DashboardRepository = {
  getDealer: () => dealer,
  getMetrics: () => metrics,
  getWeeklySales: () => weeklySales,
  getTransactions: () => transactions,
  getLowStock: () => lowStockItems,
};

export const farmersRepository: FarmersRepository = {
  list: () => farmers,
};

export const productsRepository: ProductsRepository = {
  list: () => products,
};

export const salesRepository: SalesRepository = {
  list: () => sales,
};

export const creditRepository: CreditRepository = {
  list: () => creditEntries,
};

export const suppliersRepository: SuppliersRepository = {
  list: () => suppliers,
};

export const reportsRepository: ReportsRepository = {
  getMonthlySummaries: () => monthlySummaries,
};
