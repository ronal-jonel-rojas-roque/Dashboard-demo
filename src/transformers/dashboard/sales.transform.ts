import type { Cart, SalesData } from "../../types/dashboard";

const MONTHS = [
  "Ene","Feb","Mar","Abr","May","Jun",
  "Jul","Ago","Sep","Oct","Nov","Dic"
];

export function transformSales(carts: Cart[]): SalesData[] {
  const sales = MONTHS.map((month) => ({
    month,
    sales: 0,
    orders: 0,
    customers: new Set<number>(),
  }));

  carts.forEach((cart, index) => {
    // 🔥 distribución estable (NO random)
    const month = index % 12;

    sales[month].sales += cart.total;
    sales[month].orders += 1;
    sales[month].customers.add(cart.userId);
  });

  return sales.map((item) => ({
    month: item.month,
    sales: item.sales,
    orders: item.orders,
    customers: item.customers.size,
  }));
}