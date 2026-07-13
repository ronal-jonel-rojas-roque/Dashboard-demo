import { useState, useMemo } from "react";
import { useProducts } from "../../../hook/useProducts";
import { useCategories, type Category } from "../../../hook/useCategories";

import PageHeader from "../../../components/ui/page-header/PageHeader";
import Toolbar from "../../../components/ui/toolbar/Toolbar";
import SearchInput from "../../../components/ui/search-input/SearchInput";
import FilterSelect from "../../../components/ui/filter-select/FilterSelect";
import DataTable from "../../../components/ui/data-table/DataTable";
import StatusBadge from "../../../components/ui/badge/StatusBadge";
import ActionMenu from "../../../components/ui/action-menu/ActionMenu";
import Drawer from "../../../components/ui/drawer/Drawer";
import Pagination from "../../../components/ui/pagination/Pagination";

export default function Catalog() {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [selected, setSelected] = useState<any>(null);

    const limit = 10;

    // 📦 DATA
    const { data, total } = useProducts(page, limit);
    const { categories } = useCategories();

    // 🧠 MAPA DE CATEGORÍAS (CLAVE DEL FIX)
    const categoryMap = useMemo(() => {
        const map = new Map<string, Category>();

        categories.forEach((c) => {
            map.set(c.slug, c);
        });

        return map;
    }, [categories]);

    // 🧠 OPTIONS DEL SELECT
    const categoryOptions = useMemo(() => {
        return [
            { label: "Todas", value: "" },
            ...categories.map((c) => ({
                label: c.name,
                value: c.slug,
            })),
        ];
    }, [categories]);

    // 🔍 FILTRO CORREGIDO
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

    return (
        <div className="p-6 space-y-4">

            {/* HEADER */}
            <PageHeader
                title="Productos"
                description="Gestión del catálogo de productos"
                actions={
                    <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm">
                        + Nuevo producto
                    </button>
                }
            />

            {/* TOOLBAR */}
            <Toolbar>
                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar productos..."
                />

                <FilterSelect
                    value={category}
                    onChange={setCategory}
                    placeholder="Todas las categorías"
                    options={categoryOptions}
                />
            </Toolbar>

            {/* TABLE */}
            <DataTable
                data={filtered}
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
                        header: "Precio",
                        accessor: (row) => `$${row.price}`,
                    },
                    {
                        header: "Stock",
                        accessor: "stock",
                    },
                    {
                        header: "Estado",
                        accessor: (row) => (
                            <StatusBadge
                                value={row.stock > 0 ? "active" : "inactive"}
                            />
                        ),
                    },
                    {
                        header: "Acciones",
                        accessor: (row) => (
                            <ActionMenu
                                onView={() => setSelected(row)}
                                onEdit={() => console.log("edit", row)}
                                onDelete={() => console.log("delete", row)}
                            />
                        ),
                    },
                ]}
            />

            {/* PAGINATION */}
            <div className="flex justify-center mt-6">
                <Pagination
                    page={page}
                    total={total}
                    limit={limit}
                    onPageChange={setPage}
                />
            </div>

            {/* DRAWER */}
            <Drawer
                open={!!selected}
                onClose={() => setSelected(null)}
                title={selected?.title}
            >
                {selected && (
                    <div className="space-y-4">

                        <img
                            src={selected.thumbnail}
                            className="w-full h-52 object-cover rounded-lg border border-border"
                        />

                        <div>
                            <p className="text-text-secondary text-sm">
                                {categoryMap.get(selected.category)?.name ?? selected.category}
                            </p>

                            <h2 className="text-xl font-semibold text-text-primary">
                                {selected.title}
                            </h2>

                            <p className="text-primary font-bold mt-2">
                                ${selected.price}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <div className="p-3 border border-border rounded-lg">
                                Stock: {selected.stock}
                            </div>

                            <div className="p-3 border border-border rounded-lg">
                                Rating: {selected.rating}
                            </div>
                        </div>

                        <p className="text-text-secondary text-sm">
                            {selected.description}
                        </p>

                    </div>
                )}
            </Drawer>

        </div>
    );
}