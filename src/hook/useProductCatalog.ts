import { useMemo, useState } from "react";
import { useProducts } from "../hook/useProducts";
import { useCategories, type Category } from "../hook/useCategories";

export function useProductCatalog(limit: number = 10) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const { data, total } = useProducts(page, limit);
  const { categories } = useCategories();

  // 🔥 MAPA CATEGORÍAS
  const categoryMap = useMemo(() => {
    const map = new Map<string, Category>();

    categories.forEach((c) => {
      map.set(c.slug, c);
    });

    return map;
  }, [categories]);

  // 🔥 FILTRO
  const filtered = useMemo(() => {
    return data.filter((p) => {
      const matchSearch = p.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory = category
        ? p.category === category
        : true;

      return matchSearch && matchCategory;
    });
  }, [data, search, category]);

  // 🔥 OPTIONS SELECT
  const categoryOptions = useMemo(() => {
    return [
      { label: "Todas", value: "" },
      ...categories.map((c) => ({
        label: c.name,
        value: c.slug,
      })),
    ];
  }, [categories]);

  return {
    // data
    filtered,
    total,

    // pagination
    page,
    setPage,

    // filters
    search,
    setSearch,
    category,
    setCategory,

    // UI helpers
    categoryMap,
    categoryOptions,

    loading: false,
  };
}