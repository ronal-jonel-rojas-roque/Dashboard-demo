import type { Cart } from "../../types/dashboard";

export function transformCharts(carts: Cart[]) {

  const userOrdersMap = new Map<number, number>();

  carts.forEach((cart) => {
    userOrdersMap.set(
      cart.userId,
      (userOrdersMap.get(cart.userId) || 0) + 1
    );
  });

  const data = Array.from(userOrdersMap.entries())
    .map(([userId, orders]) => ({
      userId,
      orders,
    }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 10); // Top 10 usuarios

  return {
    topCustomersOrders: data
  };
}