import { useEffect, useState } from "react";

export type Product = {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
  thumbnail: string;
  rating: number;
  description: string;
};

interface Response {
  products: Product[];
  total: number;
}

export function useProducts(page: number, limit: number = 10) {
  const [data, setData] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const skip = (page - 1) * limit;

        const res = await fetch(
          `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
        );

        const json: Response = await res.json();

        setData(json.products);
        setTotal(json.total);
      } catch (err) {
        setError("Error al cargar productos");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, limit]);

  return { data, total, loading, error };
}