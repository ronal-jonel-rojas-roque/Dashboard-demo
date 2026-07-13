import type {
  Product,
  Cart,
  TopProduct,
} from "../../types/dashboard";

export function transformTopProducts(
  products: Product[],
  carts: Cart[]
): TopProduct[] {

  const productMap = new Map<number, TopProduct>();

  products.forEach((product) => {
    productMap.set(product.id, {
      ...product,
      sales: 0,
      revenue: 0,
    });
  });

  carts.forEach((cart) => {
    cart.products.forEach((item) => {
      const product = productMap.get(item.id);

      if (!product) return;

      product.sales += item.quantity;
      product.revenue += item.total;
    });
  });

  return [...productMap.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10);
}