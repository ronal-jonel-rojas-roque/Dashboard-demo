import { useMemo, useState } from "react";

import PageHeader from "../../../components/ui/page-header/PageHeader";
import Toolbar from "../../../components/ui/toolbar/Toolbar";
import SearchInput from "../../../components/ui/search-input/SearchInput";
import FilterSelect from "../../../components/ui/filter-select/FilterSelect";
import DataTable from "../../../components/ui/data-table/DataTable";
import Drawer from "../../../components/ui/drawer/Drawer";
import Pagination from "../../../components/ui/pagination/Pagination";
import ActionMenu from "../../../components/ui/action-menu/ActionMenu";

import { useProductCatalog } from "../../../hook/useProductCatalog";

export default function Inventory() {
  const {
    filtered,
    total,
    page,
    setPage,
    search,
    setSearch,
    category,
    setCategory,
    categoryOptions,
    categoryMap,
  } = useProductCatalog(10);

  const [selected, setSelected] = useState<any>(null);
  const [stockFilter, setStockFilter] = useState("all");

  // 🔥 FILTRADO ERP
  const finalData = useMemo(() => {
    return filtered.filter((p) => {
      if (stockFilter === "low") return p.stock < 10;
      if (stockFilter === "empty") return p.stock === 0;
      return true;
    });
  }, [filtered, stockFilter]);

  // 📊 KPIs
  const kpis = useMemo(() => {
    return {
      totalProducts: filtered.length,
      totalStock: filtered.reduce((acc, p) => acc + p.stock, 0),
      lowStock: filtered.filter((p) => p.stock > 0 && p.stock < 10).length,
      outOfStock: filtered.filter((p) => p.stock === 0).length,
    };
  }, [filtered]);

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <PageHeader
        title="Inventario ERP"
        description="Control operativo de stock en tiempo real"
      />

      {/* 📊 KPI DASHBOARD */}
      <div className="grid grid-cols-4 gap-4">

        <div className="p-4 rounded-lg border bg-bg">
          <p className="text-sm text-gray-400">Productos</p>
          <h2 className="text-xl font-bold">{kpis.totalProducts}</h2>
        </div>

        <div className="p-4 rounded-lg border bg-bg">
          <p className="text-sm text-gray-400">Stock total</p>
          <h2 className="text-xl font-bold">{kpis.totalStock}</h2>
        </div>

        <div className="p-4 rounded-lg border bg-yellow-500/10">
          <p className="text-sm text-yellow-500">Bajo stock</p>
          <h2 className="text-xl font-bold text-yellow-500">
            {kpis.lowStock}
          </h2>
        </div>

        <div className="p-4 rounded-lg border bg-red-500/10">
          <p className="text-sm text-red-500">Sin stock</p>
          <h2 className="text-xl font-bold text-red-500">
            {kpis.outOfStock}
          </h2>
        </div>

      </div>

      {/* 🚨 ALERTAS */}
      <div className="p-4 border border-red-500/30 bg-red-500/10 rounded-lg">
        <h3 className="text-red-400 font-semibold mb-2">
          Alertas de inventario
        </h3>

        {filtered
          .filter((p) => p.stock < 10)
          .slice(0, 5)
          .map((p) => (
            <div
              key={p.id}
              className="flex justify-between text-sm"
            >
              <span>{p.title}</span>
              <span className="text-red-400">{p.stock}</span>
            </div>
          ))}
      </div>

      {/* 🔧 TOOLBAR ERP */}
      <Toolbar>

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Buscar productos..."
        />

        <FilterSelect
          value={category}
          onChange={setCategory}
          options={categoryOptions}
          placeholder="Categorías"
        />

        <FilterSelect
          value={stockFilter}
          onChange={setStockFilter}
          options={[
            { label: "Todos", value: "all" },
            { label: "Bajo stock", value: "low" },
            { label: "Sin stock", value: "empty" },
          ]}
          placeholder="Estado stock"
        />

      </Toolbar>

      {/* 📦 TABLA ERP */}
      <DataTable
        data={finalData}
        columns={[
          {
            header: "Producto",
            accessor: "title",
          },

          {
            header: "Categoría",
            accessor: (row) =>
              categoryMap.get(row.category)?.name ?? row.category,
          },

          {
            header: "Stock",
            accessor: (row) => (
              <span
                className={
                  row.stock === 0
                    ? "text-red-600 font-bold"
                    : row.stock < 10
                    ? "text-yellow-500 font-semibold"
                    : "text-green-500"
                }
              >
                {row.stock}
              </span>
            ),
          },

          {
            header: "Estado",
            accessor: (row) => {
              if (row.stock === 0) return "Sin stock";
              if (row.stock < 10) return "Crítico";
              return "OK";
            },
          },

          {
            header: "Acciones",
            accessor: (row) => (
              <ActionMenu
                onView={() => setSelected(row)}
                onEdit={() => console.log("Ajustar stock", row)}
                onDelete={() => console.log("Retirar", row)}
              />
            ),
          },
        ]}
      />

      {/* 📄 PAGINACIÓN */}
      <div className="flex justify-center py-4">
        <Pagination
          page={page}
          total={total}
          limit={10}
          onPageChange={setPage}
        />
      </div>

      {/* 📦 DRAWER ERP */}
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title}
      >
        {selected && (
          <div className="space-y-4">

            <img
              src={selected.thumbnail}
              className="w-full h-52 object-cover rounded-lg"
            />

            <div>
              <p className="text-sm text-gray-400">
                {categoryMap.get(selected.category)?.name ??
                  selected.category}
              </p>

              <h2 className="text-xl font-bold">
                {selected.title}
              </h2>

              <p className="text-sm text-primary">
                Stock actual: {selected.stock}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 border rounded">
                Simular + stock
              </div>

              <div className="p-3 border rounded">
                Simular - stock
              </div>
            </div>

          </div>
        )}
      </Drawer>

    </div>
  );
}