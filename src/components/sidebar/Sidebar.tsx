import { useEffect, useState } from "react";
import { HelpCircle, Settings, LogOut, ChevronDown } from "lucide-react";

import { useTheme } from "../../hook/useTheme";
import SidebarHeader from "./SidebarHeader";
import { Link, useLocation } from "react-router-dom";
import { menuSections } from "../../data/menuSections";
import { Tooltip } from "react-tooltip";

export default function Sidebar() {
    const [open, setOpen] = useState(() => {
        const saved = localStorage.getItem("sidebarOpen");
        return saved !== null ? JSON.parse(saved) : true;
    });
    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
    const { darkMode, toggleTheme } = useTheme();

    const location = useLocation();

    const toggleSubMenu = (label: string) => {
        setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
    };
    useEffect(() => {
        localStorage.setItem("sidebarOpen", JSON.stringify(open));
    }, [open]);

    return (
        <aside
            className={`h-screen flex flex-col overflow-hidden border-r transition-all duration-300
            bg-background text-foreground border-gray-200 dark:border-gray-800
            ${open ? "w-64" : "w-20"}`}
        >
            {/* HEADER */}
            <SidebarHeader
                open={open}
                setOpen={setOpen}
            />

            {/* MENU */}
            <div className="flex-1 overflow-y-auto px-3 space-y-6 py-4 select-none">
                {menuSections.map((group) => (
                    <div key={group.category}>
                        {/* Título de categoría */}
                        {open && (
                            <p className="text-[15px] text-sidebar-title uppercase font-bold px-3 mb-2">
                                {group.category}
                            </p>
                        )}

                        <div className="space-y-1">
                            {group.items.map((item) => (
                                <div key={item.label} className="relative group">
                                    {/* Item principal */}
                                    {item.subItems ? (
                                        // Es un desplegable (acordeón), se queda como div
                                        <div
                                            onClick={() => toggleSubMenu(item.label)}
                                            {...(!open && { "data-tooltip-id": "sidebar-tooltip", "data-tooltip-content": item.label })}
                                            className={`w-full flex items-center justify-between p-3 rounded-lg transition duration-200 cursor-pointer 
        ${(item.subItems?.some(sub => location.pathname === sub.path))
                                                    ? "bg-blue-600 text-white"
                                                    : "text-gray-500 hover:bg-black hover:text-white dark:text-gray-400 dark:hover:bg-orange-500 dark:hover:text-white"
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                {item.icon}
                                                {open && <span className="text-sm">{item.label}</span>}
                                            </div>
                                            {open && <ChevronDown size={16} className={openMenus[item.label] ? "rotate-180" : ""} />}
                                        </div>
                                    ) : (
                                        // NO tiene subItems, es un enlace directo
                                        <Link
                                            to={item.path}
                                            {...(!open && { "data-tooltip-id": "sidebar-tooltip", "data-tooltip-content": item.label })}
                                            className={`w-full flex items-center justify-between p-3 rounded-lg transition duration-200 cursor-pointer 
        ${location.pathname === item.path
                                                    ? "bg-blue-600 text-white"
                                                    : "text-gray-500 hover:bg-black hover:text-white dark:text-gray-400 dark:hover:bg-orange-500 dark:hover:text-white"
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                {item.icon}
                                                {open && <span className="text-sm">{item.label}</span>}
                                            </div>
                                        </Link>
                                    )}
                                    {/* Sub-menús desplegables */}
                                    {item.subItems && openMenus[item.label] && (
                                        <div className={`mt-1 space-y-1 w-full ${open ? "pl-6" : "pl-2"}`}>
                                            {item.subItems.map((sub) => (
                                                <Link
                                                    key={sub.label}
                                                    to={sub.path}
                                                    {...(!open && { "data-tooltip-id": "sidebar-tooltip", "data-tooltip-content": sub.label })}
                                                    className={`flex items-center gap-3 text-sm p-2 rounded-lg transition duration-200 ${location.pathname === sub.path
                                                        ? "text-blue-600 font-medium"
                                                        : "text-gray-400 hover:bg-black hover:text-white dark:hover:bg-orange-500 dark:hover:text-white"
                                                        }`}

                                                >
                                                    <span className="shrink-0">{sub.icon}</span>
                                                    {open && <span className="block">{sub.label}</span>}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* FOOTER */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-3">
                <button className="flex items-center gap-3 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition">
                    <HelpCircle size={18} />
                    {open && "Ayuda"}
                </button>

                <button className="flex items-center gap-3 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition">
                    <Settings size={18} />
                    {open && "Configuración"}
                </button>

                <button className="flex items-center gap-3 text-red-500 hover:text-red-700 transition">
                    <LogOut size={18} />
                    {open && "Cerrar sesión"}
                </button>

                {/* THEME */}
                <div className="flex items-center justify-between pt-3">
                    {open && (
                        <span className="text-xs text-gray-400">
                            {darkMode ? "Modo Noche" : "Modo Día"}
                        </span>
                    )}

                    <button
                        onClick={toggleTheme}
                        className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-700 text-xs"
                    >
                        {darkMode ? "🌙" : "☀️"}
                    </button>
                </div>
            </div>

            {/* TOOLTIP COMPONENT */}
            <Tooltip
                id="sidebar-tooltip"
                place="right"
                offset={15}
                className="!bg-black !text-white dark:!bg-orange-500 !rounded-lg !shadow-xl !px-3 !py-1 !font-medium !text-sm !z-50"
            />
        </aside>
    );
}