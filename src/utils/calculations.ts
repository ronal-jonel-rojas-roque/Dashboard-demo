import type { Cart } from "../types/dashboard";

export function calculateRevenue(carts: Cart[]): number {
  return carts.reduce((acc, cart) => acc + cart.total, 0);
}