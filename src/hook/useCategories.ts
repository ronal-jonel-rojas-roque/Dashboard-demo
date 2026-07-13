import { useEffect, useState } from "react";

export type Category = {
  slug: string;
  name: string;
  url: string;
};

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);

        const res = await fetch("https://dummyjson.com/products/categories");
        const data: Category[] = await res.json();

        setCategories(data);
      } catch (error) {
        console.error("Error loading categories", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading };
}