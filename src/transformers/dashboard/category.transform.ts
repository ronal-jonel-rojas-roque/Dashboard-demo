import type {
  Product,
  CategorySales,
} from "../../types/dashboard";

export function transformCategories(
  products: Product[]
): CategorySales[] {
  const map = new Map<string, number>();

  products.forEach((product) => {
    map.set(
      product.category,
      (map.get(product.category) ?? 0) + product.price
    );
  });

  return [...map.entries()]
    .map(([category, value]) => ({
      category,
      value: Number(value.toFixed(2)),
    }))
    .sort((a, b) => b.value - a.value);
}