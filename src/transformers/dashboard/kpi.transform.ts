import type { Cart, KPI, Product, User } from "../../types/dashboard";
import { calculateRevenue } from "../../utils/calculations";

import {
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  Receipt,
  TrendingUp,
} from "lucide-react";
import { formatValue } from "../../utils/formatters";

export function transformKPIs(
  users: User[],
  products: Product[],
  carts: Cart[]
): KPI[] {
  const totalSales = calculateRevenue(carts);

  const averageTicket =
    carts.length > 0 ? totalSales / carts.length : 0;

  const conversion =
    users.length > 0 ? (carts.length / users.length) * 100 : 0;

  return [
    {
      id: 1,
      title: "Ventas",
      value: totalSales,
        displayValue: formatValue(totalSales, "currency"),
      percentage: 12.4,
      trend: "up",
      icon: DollarSign,
      history: [25, 30, 28, 35, 40, 38, 50],
    },
    {
      id: 2,
      title: "Clientes",
      value: users.length,
      displayValue: formatValue(users.length, "number"),
      percentage: 5.6,
      trend: "up",
      icon: Users,
      history: [10, 12, 15, 18, 20, 24, 30],
    },
    {
      id: 3,
      title: "Productos",
      value: products.length,
      displayValue: formatValue(products.length, "number"),
      percentage: 3.2,
      trend: "up",
      icon: Package,
      history: [70, 72, 75, 80, 85, 90, 100],
    },
    {
      id: 4,
      title: "Pedidos",
      value: carts.length,
      displayValue: formatValue(carts.length, "number"),
      percentage: 1.5,
      trend: "down",
      icon: ShoppingCart,
      history: [45, 42, 40, 38, 35, 34, 30],
    },
    {
      id: 5,
      title: "Ticket Promedio",
      value: Number(averageTicket.toFixed(2)),
      displayValue: formatValue(averageTicket, "currency"),
      percentage: 4.8,
      trend: "up",
      icon: Receipt,
      history: [150, 160, 158, 170, 180, 195, 210],
    },
    {
      id: 6,
      title: "Conversión",
      value: Number(conversion.toFixed(2)),
      displayValue: formatValue(conversion, "percent"),
      percentage: 2.3,
      trend: "up",
      icon: TrendingUp,
      history: [2.1, 2.2, 2.4, 2.5, 2.8, 3.0, 3.3],
    },
  ];
}