import { motion } from "framer-motion";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
} from "lucide-react";

import type { Customer } from "../../types/customer";
import type { SortKey } from "../../hook/useCustomerTable";
import { useCustomerTable } from "../../hook/useCustomerTable";
import CustomerModal from "./CustomerModal";
import toast from "react-hot-toast";

interface Props {
  customers: Customer[];
}

/* =========================
   HEADER CELL
========================= */

type HeaderCellProps = {
  label: string;
  icon?: React.ReactNode;
  sortKey?: SortKey;
  activeSortKey?: SortKey;
  sortOrder?: "asc" | "desc";
  onSort?: (key: SortKey) => void;
};

function HeaderCell({
  label,
  icon,
  sortKey,
  activeSortKey,
  sortOrder,
  onSort,
}: HeaderCellProps) {
  const renderSort = () => {
    if (!sortKey) return <ArrowUpDown size={14} />;

    if (activeSortKey !== sortKey) {
      return <ArrowUpDown size={14} />;
    }

    return sortOrder === "asc" ? (
      <ArrowUp size={14} />
    ) : (
      <ArrowDown size={14} />
    );
  };

  return (
    <th
      onClick={() => sortKey && onSort?.(sortKey)}
      className="cursor-pointer px-4 py-3 text-center font-semibold text-text-secondary select-none"
    >
      <div className="flex items-center justify-center gap-2">
        {icon && <span className="text-xs opacity-80">{icon}</span>}
        <span>{label}</span>
        {renderSort()}
      </div>
    </th>
  );
}

/* =========================
   COMPONENTE PRINCIPAL
========================= */

export default function CustomerTable({ customers }: Props) {
  const {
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
    data,
    openCustomer,
    closeCustomer,
    selectedCustomer,
    isModalOpen,
  } = useCustomerTable(customers);

  /* =========================
     GUARDAR CAMBIOS (SIMULADO)
  ========================= */

  const handleSave = (updated: Customer) => {
    const original = selectedCustomer;

    if (!original) return;

    const changes: string[] = [];

    if (original.name !== updated.name) {
      changes.push(`nombre "${original.name}" → "${updated.name}"`);
    }

    if (original.email !== updated.email) {
      changes.push(`email "${original.email}" → "${updated.email}"`);
    }

    if (original.status !== updated.status) {
      changes.push(`estado "${original.status}" → "${updated.status}"`);
    }

    if (changes.length === 0) {
      toast("No se realizaron cambios.");
    } else {
      toast.success(
        `Se editaron los datos de ${original.name}: ${changes.join(", ")}`
      );
    }

    closeCustomer();
  };
  return (
    <div className="space-y-4">

      {/* ================= FILTERS ================= */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">

        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Buscar cliente..."
          className="px-3 py-2 rounded-md border border-border bg-card-bg text-sm w-full md:w-72"
        />

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as any);
            setPage(1);
          }}
          className="px-3 py-2 rounded-md border border-border bg-card-bg text-sm"
        >
          <option value="all">Todos</option>
          <option value="Active">Activos</option>
          <option value="Inactive">Inactivos</option>
          <option value="Premium">Premium</option>
        </select>

      </div>

      {/* ================= TABLE ================= */}
      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm border-collapse">

          <thead>
            <tr className="bg-card-bg/40 border-b border-border">

              <HeaderCell
                label="Nombre"
                icon="👤"
                sortKey="name"
                activeSortKey={sortKey}
                sortOrder={sortOrder}
                onSort={changeSort}
              />

              <HeaderCell
                label="Estado"
                icon="⚡"
              />

              <HeaderCell
                label="Órdenes"
                icon="🛒"
                sortKey="orders"
                activeSortKey={sortKey}
                sortOrder={sortOrder}
                onSort={changeSort}
              />

              <HeaderCell
                label="Gastado"
                icon="💰"
                sortKey="totalSpent"
                activeSortKey={sortKey}
                sortOrder={sortOrder}
                onSort={changeSort}
              />

              <HeaderCell
                label="Última compra"
                icon="📅"
                sortKey="lastPurchase"
                activeSortKey={sortKey}
                sortOrder={sortOrder}
                onSort={changeSort}
              />

              <th className="px-4 py-3 text-center">
                Acciones
              </th>

            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="text-5xl">🔍</div>

                    <h3 className="text-lg font-semibold text-text-primary">
                      No se encontraron clientes
                    </h3>

                    <p className="text-sm text-text-secondary">
                      Intenta cambiar el texto de búsqueda o los filtros aplicados.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((c, index) => (
                <motion.tr
                  key={c.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: 1.01 }}
                  className="border-t border-border text-center transition hover:bg-card-bg/60"
                >

                  <td className="py-3 font-medium text-text-primary">
                    {c.name}
                  </td>

                  <td>
                    <span
                      className={`
                      px-2 py-1 rounded-full text-xs
                      ${c.status === "Premium"
                          ? "bg-yellow-500/10 text-yellow-500"
                          : c.status === "Active"
                            ? "bg-green-500/10 text-green-500"
                            : "bg-gray-500/10 text-gray-400"
                        }
                    `}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td>{c.orders}</td>

                  <td className="font-semibold">
                    ${c.totalSpent.toLocaleString()}
                  </td>

                  <td>
                    {new Date(c.lastPurchase).toLocaleDateString()}
                  </td>

                  <td>
                    <button
                      onClick={() => openCustomer(c)}
                      className="flex items-center gap-1 mx-auto px-3 py-1 text-xs rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition"
                    >
                      <Eye size={14} />
                      Ver
                    </button>
                  </td>

                </motion.tr>
              ))
            )}
          </tbody>

        </table>
      </div>

      {/* ================= PAGINATION ================= */}
      <div className="flex justify-center items-center gap-3">
        <button
          onClick={() => setPage(Math.max(page - 1, 1))}
          className="px-3 py-1 rounded bg-card-bg border border-border"
        >
          Prev
        </button>

        <span className="text-sm text-text-secondary">
          {page} / {totalPages}
        </span>

        <button
          onClick={() => setPage(Math.min(page + 1, totalPages))}
          className="px-3 py-1 rounded bg-card-bg border border-border"
        >
          Next
        </button>
      </div>

      {/* ================= MODAL ================= */}
      <CustomerModal
        customer={selectedCustomer}
        isOpen={isModalOpen}
        onClose={closeCustomer}
        onSave={handleSave}
      />

    </div>
  );
}