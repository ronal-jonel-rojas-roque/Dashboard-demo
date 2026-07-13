import type { LucideIcon } from "lucide-react";

export interface KPI {
  id: number;
  title: string;
  value: number;
  displayValue: string;
  percentage: number;
  trend: "up" | "down";
  icon: LucideIcon;
  history: number[];
}

export interface SalesData {
  month: string;
  sales: number;
  orders: number;
  customers: number;
}

export interface OrderStatus {
  name: string;
  value: number;
}

export interface CategorySales {
  category: string;
  value: number;
  count?: number;
}

export interface Activity {
  id: number;
  type: 'Compra' | 'pedido' | 'Cliente' | 'pago' | 'Producto' | 'Actualización';
  userName: string;
  action: string;
  createdAt: string;
  avatar?: string;
}

export interface TopProduct {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  sales: number;
  revenue: number;
}

export interface DashboardSummary {
  kpis: KPI[];
  sales: SalesData[];
  orderStatus: OrderStatus[];
  categorySales: CategorySales[];
  activity: Activity[];
  topProducts: TopProduct[];
}
export interface CartProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Cart {
  id: number;
  products: CartProduct[];
  total: number;
  userId: number;
}

export interface User {
  id: number;

  firstName: string;
  lastName: string;

  maidenName?: string;

  age: number;

  email: string;

  phone: string;

  image: string;

  company: {
    name: string;
    department: string;
    title: string;
  };

  address: {
    city: string;
    state: string;
    country: string;
    address: string;
    postalCode: string;
  };
}

export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
}