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

export const dealer: DealerProfile = {
  name: "Ramesh Patel",
  initials: "RP",
  storeName: "Patel Agro Store",
  location: "Pune",
};

export const metrics: Metric[] = [
  { label: "Today's Sales", value: "₹89,400", detail: "+12.4% vs yesterday", trend: "up", tone: "green" },
  { label: "Outstanding Credit", value: "₹4,23,600", detail: "38 farmers on credit", trend: "neutral", tone: "amber" },
  { label: "Active Farmers", value: "148", detail: "+4 registered this month", trend: "up", tone: "blue" },
  { label: "Low Stock Alerts", value: "4 items", detail: "Immediate restocking needed", trend: "down", tone: "red" },
];

export const weeklySales: SalesDataPoint[] = [
  { day: "Mon", sales: 45200, credit: 18000 }, { day: "Tue", sales: 38900, credit: 12400 },
  { day: "Wed", sales: 52100, credit: 22000 }, { day: "Thu", sales: 67800, credit: 31500 },
  { day: "Fri", sales: 41300, credit: 15200 }, { day: "Sat", sales: 89400, credit: 38600 },
  { day: "Sun", sales: 73200, credit: 28900 },
];

export const transactions: Transaction[] = [
  { id: "TXN-2847", farmer: "Suresh Kumar", product: "DAP Fertilizer 50kg × 4", amount: 8400, status: "credit", time: "2:34 PM" },
  { id: "TXN-2846", farmer: "Ramesh Yadav", product: "Urea 45kg × 10", amount: 12600, status: "paid", time: "1:12 PM" },
  { id: "TXN-2845", farmer: "Bharat Singh", product: "Chlorpyrifos 1L × 3", amount: 3200, status: "partial", time: "11:48 AM" },
  { id: "TXN-2844", farmer: "Anjali Devi", product: "Wheat HYV Seeds 5kg × 8", amount: 6800, status: "credit", time: "10:22 AM" },
];

export const lowStockItems: StockItem[] = [
  { name: "DAP Fertilizer 50kg", stock: 12, threshold: 20, unit: "bags" },
  { name: "Chlorpyrifos 1L", stock: 8, threshold: 15, unit: "btls" },
  { name: "Wheat HYV Seeds 5kg", stock: 6, threshold: 10, unit: "packs" },
  { name: "Urea 45kg", stock: 18, threshold: 25, unit: "bags" },
];

export const farmers: Farmer[] = [
  { id: "KSN-001", name: "Suresh Kumar", village: "Vadgaon", phone: "94220 38471", landAcres: 4.5, crops: ["Wheat", "Sugarcane"], creditUsed: 42600, creditLimit: 80000, status: "overdue", lastPurchase: "DAP 50kg × 4", lastDate: "11 Jul" },
  { id: "KSN-002", name: "Anjali Devi", village: "Khed", phone: "98765 12340", landAcres: 2.8, crops: ["Rice", "Vegetables"], creditUsed: 38900, creditLimit: 60000, status: "active", lastPurchase: "Urea 45kg × 6", lastDate: "9 Jul" },
  { id: "KSN-003", name: "Bharat Singh", village: "Maval", phone: "99001 55678", landAcres: 6.2, crops: ["Sugarcane"], creditUsed: 31200, creditLimit: 70000, status: "overdue", lastPurchase: "NPK Complex × 8", lastDate: "8 Jul" },
  { id: "KSN-004", name: "Ramkishore Patel", village: "Mulshi", phone: "87654 99021", landAcres: 3.1, crops: ["Wheat", "Cotton"], creditUsed: 27800, creditLimit: 50000, status: "active", lastPurchase: "Seeds HYV × 5", lastDate: "7 Jul" },
  { id: "KSN-005", name: "Sunita Jadhav", village: "Bhor", phone: "75432 10987", landAcres: 5.4, crops: ["Rice"], creditUsed: 19400, creditLimit: 60000, status: "active", lastPurchase: "Bio Fertilizer × 4", lastDate: "6 Jul" },
  { id: "KSN-006", name: "Dinesh Kamble", village: "Vadgaon", phone: "70123 88456", landAcres: 1.8, crops: ["Vegetables"], creditUsed: 8200, creditLimit: 30000, status: "new", lastPurchase: "Pesticide Mix × 2", lastDate: "5 Jul" },
];

export const products: Product[] = [
  { id: "PRD-001", name: "DAP Fertilizer 50kg", category: "Fertilizer", price: 1450, stock: 12, unit: "bags", threshold: 20 },
  { id: "PRD-002", name: "Urea 45kg", category: "Fertilizer", price: 268, stock: 18, unit: "bags", threshold: 25 },
  { id: "PRD-003", name: "NPK Complex 25kg", category: "Fertilizer", price: 1520, stock: 34, unit: "bags", threshold: 15 },
  { id: "PRD-004", name: "Wheat HYV Seeds 5kg", category: "Seeds", price: 850, stock: 6, unit: "packs", threshold: 10 },
  { id: "PRD-005", name: "Paddy Seeds 10kg", category: "Seeds", price: 1200, stock: 22, unit: "packs", threshold: 12 },
  { id: "PRD-006", name: "Chlorpyrifos 1L", category: "Pesticide", price: 620, stock: 8, unit: "btls", threshold: 15 },
  { id: "PRD-007", name: "Bio Fertilizer 5L", category: "Pesticide", price: 1180, stock: 26, unit: "cans", threshold: 10 },
  { id: "PRD-008", name: "Knapsack Sprayer 16L", category: "Equipment", price: 2350, stock: 9, unit: "units", threshold: 5 },
];

export const sales: Sale[] = [
  { id: "SAL-1042", farmer: "Suresh Kumar", items: "DAP 50kg × 4", total: 8400, status: "credit", date: "11 Jul 2025" },
  { id: "SAL-1041", farmer: "Ramesh Yadav", items: "Urea 45kg × 10", total: 12600, status: "paid", date: "11 Jul 2025" },
  { id: "SAL-1040", farmer: "Bharat Singh", items: "Chlorpyrifos 1L × 3", total: 3200, status: "partial", date: "10 Jul 2025" },
  { id: "SAL-1039", farmer: "Anjali Devi", items: "Wheat Seeds 5kg × 8", total: 6800, status: "credit", date: "10 Jul 2025" },
  { id: "SAL-1038", farmer: "Mohan Lal Sharma", items: "NPK Complex 25kg × 6", total: 9100, status: "paid", date: "9 Jul 2025" },
  { id: "SAL-1037", farmer: "Kavita Patil", items: "Bio Fertilizer 5L × 2", total: 2400, status: "paid", date: "9 Jul 2025" },
  { id: "SAL-1036", farmer: "Priya Shinde", items: "Sprayer 16L × 1", total: 2350, status: "paid", date: "8 Jul 2025" },
];

export const creditEntries: CreditEntry[] = [
  { id: "CRD-001", farmer: "Suresh Kumar", village: "Vadgaon", outstanding: 42600, creditLimit: 80000, overdue: true, lastPayment: "28 Jun 2025" },
  { id: "CRD-002", farmer: "Anjali Devi", village: "Khed", outstanding: 38900, creditLimit: 60000, overdue: false, lastPayment: "4 Jul 2025" },
  { id: "CRD-003", farmer: "Bharat Singh", village: "Maval", outstanding: 31200, creditLimit: 70000, overdue: true, lastPayment: "21 Jun 2025" },
  { id: "CRD-004", farmer: "Ramkishore Patel", village: "Mulshi", outstanding: 27800, creditLimit: 50000, overdue: false, lastPayment: "6 Jul 2025" },
  { id: "CRD-005", farmer: "Mahesh Thorat", village: "Khed", outstanding: 56400, creditLimit: 100000, overdue: true, lastPayment: "15 Jun 2025" },
  { id: "CRD-006", farmer: "Sunita Jadhav", village: "Bhor", outstanding: 19400, creditLimit: 60000, overdue: false, lastPayment: "8 Jul 2025" },
];

export const suppliers: Supplier[] = [
  { id: "SUP-001", name: "Rajesh Agarwal", company: "Krishi Agro Distributors", phone: "98220 11223", category: "Fertilizer", payable: 184000, lastOrder: "8 Jul 2025" },
  { id: "SUP-002", name: "Vikram Mehta", company: "Bharat Seeds Pvt Ltd", phone: "97650 44556", category: "Seeds", payable: 62500, lastOrder: "5 Jul 2025" },
  { id: "SUP-003", name: "Santosh Pawar", company: "GreenShield Chemicals", phone: "99870 77889", category: "Pesticide", payable: 43800, lastOrder: "2 Jul 2025" },
  { id: "SUP-004", name: "Anil Kulkarni", company: "AgriTools & Equipment Co", phone: "94050 33221", category: "Equipment", payable: 28900, lastOrder: "27 Jun 2025" },
];

export const monthlySummaries: MonthlySummary[] = [
  { month: "Feb", revenue: 482000, credit: 152000 },
  { month: "Mar", revenue: 561000, credit: 189000 },
  { month: "Apr", revenue: 638000, credit: 214000 },
  { month: "May", revenue: 574000, credit: 176000 },
  { month: "Jun", revenue: 692000, credit: 241000 },
  { month: "Jul", revenue: 408000, credit: 158000 },
];
