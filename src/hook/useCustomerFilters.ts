import { useState, useMemo } from "react";
import type { Customer } from "../types/customer";

export function useCustomerFilters(customers: Customer[]) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | Customer["status"]>("all");
  const [sort, setSort] = useState<"spent" | "orders">("spent");

  const filtered = useMemo(() => {
    if (!customers?.length) return [];
    let data = [...customers];

    if (search) {
      data = data.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== "all") {
      data = data.filter((c) => c.status === status);
    }

    data.sort((a, b) => {
      if (sort === "spent") return b.totalSpent - a.totalSpent;
      return b.orders - a.orders;
    });

    return data;
  }, [customers, search, status, sort]);

  return {
    search,
    setSearch,
    status,
    setStatus,
    sort,
    setSort,
    filtered,
  };
}