import type { Cart, Product, User } from "../../types/dashboard";
import { calculateRevenue } from "../../utils/calculations";

export function transformStatistics(
  users: User[],
  products: Product[],
  carts: Cart[]
) {

  const totalRevenue = calculateRevenue(carts);

  const averageRevenuePerUser =
    users.length > 0 ? totalRevenue / users.length : 0;

  const averageOrdersPerUser =
    users.length > 0 ? carts.length / users.length : 0;

  const productToUserRatio =
    users.length > 0 ? products.length / users.length : 0;

  const cartValueDistribution = carts.map(cart => cart.total);

  return {
    totalRevenue,
    averageRevenuePerUser: Number(averageRevenuePerUser.toFixed(2)),
    averageOrdersPerUser: Number(averageOrdersPerUser.toFixed(2)),
    productToUserRatio: Number(productToUserRatio.toFixed(2)),
    cartValueDistribution
  };
}