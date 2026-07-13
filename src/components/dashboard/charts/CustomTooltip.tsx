import type {
  TooltipContentProps,
} from "recharts";

import type {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";
import { formatValue } from "../../../utils/formatters";

export default function CustomTooltip({
  active,
  payload,
  label,
}: TooltipContentProps<ValueType, NameType>) {

  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return ( 
    <div
      className="
      bg-card-bg
      border
      border-border
      rounded-xl
      shadow-xl
      p-4
      min-w-[180px]
      "
    >
      <h3 className="font-semibold text-text-primary mb-3">
        {label}
      </h3>

      <div className="space-y-2 text-sm">

        <div className="flex justify-between">

          <span className="text-text-secondary">
            Ventas
          </span>

          <span className="font-semibold text-primary">
            {formatValue(data.sales, "currency")}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-text-secondary">
            Pedidos
          </span>

          <span className="font-semibold">
            {data.orders}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-text-secondary">
            Clientes
          </span>

          <span className="font-semibold">
            {data.customers}
          </span>

        </div>

      </div>

    </div>
  );
}