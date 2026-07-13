import { useMemo, useState } from "react";
import type { Customer } from "../types/customer";

export type SortKey =
  | "name"
  | "orders"
  | "totalSpent"
  | "lastPurchase";

export function useCustomerTable(customers: Customer[]) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | Customer["status"]>("all");

  const [sortKey, setSortKey] = useState<SortKey>("totalSpent");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const [page, setPage] = useState(1);
  const pageSize = 8;

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  const closeCustomer = () => {
    setSelectedCustomer(null);
    setIsModalOpen(false);
  };

  const filtered = useMemo(() => {
    let data = [...customers];

    // 🔎 search
    if (search) {
      data = data.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    // 🎯 status
    if (status !== "all") {
      data = data.filter((c) => c.status === status);
    }

    // 📊 sort
    data.sort((a, b) => {
      let aValue: any = a[sortKey];
      let bValue: any = b[sortKey];

      if (sortKey === "lastPurchase") {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      return sortOrder === "asc"
        ? aValue > bValue ? 1 : -1
        : aValue < bValue ? 1 : -1;
    });

    return data;
  }, [customers, search, status, sortKey, sortOrder]);

  const totalPages = Math.ceil(filtered.length / pageSize);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  const changeSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortOrder("desc");
    }
  };

  return {
  search,
  setSearch,
  status,
  setStatus,

  sortKey,
  sortOrder,
  changeSort,

  page,
  setPage,
  totalPages,

  data: paginated,

  openCustomer,
  closeCustomer,
  selectedCustomer,
  isModalOpen,
};
}

export const notify = (message: string) => {
  const el = document.createElement("div");
  el.innerText = message;

  el.className =
    "fixed bottom-4 right-4 bg-black text-white px-4 py-2 rounded-md shadow-lg z-50";

  document.body.appendChild(el);

  setTimeout(() => {
    el.remove();
  }, 2500);
};