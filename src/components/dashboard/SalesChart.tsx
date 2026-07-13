import { motion } from "framer-motion";
import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import type { SalesData } from "../../types/dashboard";
import { chartColors } from "../../utils/chartColors";
import ChartHeader from "./charts/ChartHeader";
import CustomTooltip from "./charts/CustomTooltip";
import { useDashboardFilters, type Range } from "../../hook/useDashboardFilters";

interface Props {
  data: SalesData[];
}

const ranges: Range[] = ["3m", "6m", "12m", "all"];

export default function SalesChart({ data }: Props) {
  const { range, setRange, month, setMonth } = useDashboardFilters();

  // meses disponibles
  const months = useMemo(() => data.map((d) => d.month), [data]);

  // filtro combinado
  const filteredData = useMemo(() => {
    let base = [...data];

    if (range === "3m") base = base.slice(-3);
    if (range === "6m") base = base.slice(-6);
    if (range === "12m") base = base.slice(-12);

    if (month !== "all") {
      base = base.filter((d) => d.month === month);
    }

    return base;
  }, [data, range, month])
  //  KPIs
  const totalSales = filteredData.reduce((s, i) => s + i.sales, 0);

  const current = filteredData.at(-1)?.sales ?? 0;
  const previous = filteredData.at(-2)?.sales ?? 0;

  const trend =
    previous === 0 ? 0 : ((current - previous) / previous) * 100;

  const trendColor =
    trend > 0
      ? chartColors.success
      : trend < 0
        ? chartColors.danger
        : chartColors.primary;

  const comparison = current - previous;

  return (
    <motion.div
      id="sales-chart"
      key={range + month}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-card-bg border border-border rounded-2xl shadow-md p-6 h-full flex flex-col"
    >
      {/* HEADER */}
      <div className="flex justify-between items-start mb-3 select-none">
        <ChartHeader
          title="Ventas Mensuales"
          total={totalSales}
          trend={trend}
        />

        {/* filtro por mes */}
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="bg-card-bg border border-border px-2 py-1 rounded-md text-sm"
        >
          <option value="all">Todos</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* COMPARACIÓN */}
      <div className="text-xs text-text-secondary mb-2">
        {month === "all" && (
          <span>
            {comparison >= 0 ? "📈" : "📉"} vs mes anterior:{" "}
            <b
              className={
                comparison >= 0 ? "text-green-500" : "text-red-500"
              }
            >
              {comparison.toFixed(0)}
            </b>
          </span>
        )}
      </div>

      {/* 🎛️ FILTRO RANGO */}
      <div className="flex gap-2 mb-3">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-2 py-1 rounded-md text-xs border transition ${range === r
                ? "bg-blue-500 text-white border-blue-500"
                : "border-border text-text-primary"
              }`}
          >
            {r.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CHART */}
      <div className="w-full h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient
                id="salesGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor={trendColor}
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor={trendColor}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid opacity={0.15} vertical={false} />

            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />

            <Tooltip content={CustomTooltip} />

            <Area
              type="monotone"
              dataKey="sales"
              stroke={trendColor}
              fill="url(#salesGradient)" 
              strokeWidth={3}
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}