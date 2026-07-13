import { motion } from "framer-motion";
import { Search } from "lucide-react";
import type { Customer } from "../../types/customer";

interface Props {
  search: string;
  setSearch: (value: string) => void;

  status: "all" | Customer["status"];
  setStatus: (value: "all" | Customer["status"]) => void;

  sort: "spent" | "orders";
  setSort: (value: "spent" | "orders") => void;
}

export function CustomerFilters({
  search,
  setSearch,
  status,
  setStatus,
  sort,
  setSort,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col md:flex-row gap-4 items-center justify-between"
    >
      {/* SEARCH */}
      <div className="relative w-full md:w-1/3">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar cliente..."
          className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-card-bg text-text-primary"
        />
      </div>

      {/* FILTERS */}
      <div className="flex gap-3 w-full md:w-auto">
        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value as any)
          }
          className="px-3 py-2 rounded-lg border border-border bg-card-bg text-text-primary"
        >
          <option value="all">Todos</option>
          <option value="Active">Activos</option>
          <option value="Inactive">Inactivos</option>
          <option value="Premium">Premium</option>
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value as any)
          }
          className="px-3 py-2 rounded-lg border border-border bg-card-bg text-text-primary"
        >
          <option value="spent">Mayor gasto</option>
          <option value="orders">Más órdenes</option>
        </select>
      </div>
    </motion.div>
  );
}