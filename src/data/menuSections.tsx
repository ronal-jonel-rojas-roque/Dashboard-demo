import {
  LayoutDashboard,
  Users,
  Package,
  Boxes,
  ShoppingCart,
  Truck,
  RotateCcw,
  Building2,
  ClipboardList,
  UserCog,
  ShieldCheck,
  BarChart3,
  Megaphone,
  TicketPercent,
  BadgePercent,
  MessageSquareMore,
  FileText,
} from "lucide-react";

export const menuSections = [
  {
    category: "Operación",
    items: [
      {
        label: "Resumen",
        icon: <LayoutDashboard size={20} />,
        path: "/",
      },

      {
        label: "Clientes",
        icon: <Users size={20} />,
        path: "/customers",
      },

      {
        label: "Productos",
        icon: <Package size={20} />,
        path: "/products",
        subItems: [
          {
            label: "Catálogo",
            path: "/products/catalog",
            icon: <Package size={16} />,
          },
          {
            label: "Inventario",
            path: "/products/inventory", 
            icon: <Boxes size={16} />,
          },
        ],
      },

      {
        label: "Pedidos",
        icon: <ShoppingCart size={20} />,
        path: "/orders",
        subItems: [
          {
            label: "Pedidos",
            path: "/orders/list",
            icon: <FileText size={16} />,
          },
          {
            label: "Seguimiento",
            path: "/orders/tracking",
            icon: <Truck size={16} />,
          },
          {
            label: "Devoluciones",
            path: "/orders/returns",
            icon: <RotateCcw size={16} />,
          },
        ],
      },

      {
        label: "Marketing",
        icon: <Megaphone size={20} />,
        path: "/marketing",
        subItems: [
          {
            label: "Promociones",
            path: "/marketing/promotions",
            icon: <BadgePercent size={16} />,
          },
          {
            label: "Cupones",
            path: "/marketing/coupons",
            icon: <TicketPercent size={16} />,
          },
          {
            label: "Campañas",
            path: "/marketing/campaigns",
            icon: <Megaphone size={16} />,
          },
        ],
      },

      {
        label: "Abastecimiento",
        icon: <Building2 size={20} />,
        path: "/supply",
        subItems: [
          {
            label: "Proveedores",
            path: "/supply/suppliers",
            icon: <Building2 size={16} />,
          },
          {
            label: "Compras",
            path: "/supply/purchases",
            icon: <ClipboardList size={16} />,
          },
        ],
      },

      {
        label: "Reseñas",
        icon: <MessageSquareMore size={20} />,
        path: "/reviews",
      },
    ],
  },

  {
    category: "Administración",
    items: [
      {
        label: "Usuarios",
        icon: <UserCog size={20} />,
        path: "/users",
      },
      {
        label: "Roles y Permisos",
        icon: <ShieldCheck size={20} />,
        path: "/roles",
      },
    ],
  },

  {
    category: "Reportes",
    items: [
      {
        label: "Analítica",
        icon: <BarChart3 size={20} />,
        path: "/reports",
      },
    ],
  },
];