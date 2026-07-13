import type { Customer } from "../../types/customer";
import CustomerStatCard from "./CustomerStatCard";

import {
  Users,
  Crown,
  UserCheck,
  DollarSign,
  ShoppingBag,
} from "lucide-react";

import { chartColors } from "../../utils/chartColors";

interface Props {
  customers: Customer[];
}

export default function CustomerStats({ customers }: Props) {
  const total = customers.length;

  const premium = customers.filter(c => c.status === "Premium").length;

  const active = customers.filter(c => c.status === "Active").length;

  const avgSpent =
    customers.reduce((a, b) => a + b.totalSpent, 0) / customers.length;

  const avgOrders =
    customers.reduce((a, b) => a + b.orders, 0) / customers.length;

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

      <CustomerStatCard
        title="Clientes"
        value={total}
        icon={Users}
        color={chartColors.primary}
      />

      <CustomerStatCard
        title="Premium"
        value={premium}
        icon={Crown}
        color={chartColors.warning}
      />

      <CustomerStatCard
        title="Activos"
        value={active}
        icon={UserCheck}
        color={chartColors.success}
      />

      <CustomerStatCard
        title="Promedio Gastado"
        value={`$${avgSpent.toFixed(0)}`}
        icon={DollarSign}
        color={chartColors.purple}
      />

      <CustomerStatCard
        title="Órdenes Promedio"
        value={avgOrders.toFixed(1)}
        icon={ShoppingBag}
        color={chartColors.cyan}
      />

    </div>
  );
}