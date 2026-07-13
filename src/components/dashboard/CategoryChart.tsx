import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { CategorySales } from "../../types/dashboard";
import { chartColors } from "../../utils/chartColors";

interface Props {
  data: CategorySales[];
}

export default function CategoryChart({ data }: Props) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.01 }}
      className="
        bg-card-bg select-none
        border border-border
        rounded-2xl
        shadow-md
        p-6
        h-full
        flex flex-col
      "
    >
      {/* HEADER */}
      <h2 className="text-lg font-semibold text-text-primary mb-4">
        Ventas por categoría
      </h2>

      {/* PIE CHART */}
      <div className="h-[65%]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={70}
              outerRadius={95}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={chartColors.pie[index % chartColors.pie.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* LISTA CON SCROLL */}
      <div className="h-[35%] overflow-y-auto pr-2 space-y-3 mt-3">
        {data.map((item, index) => {
          const percentage = ((item.value / total) * 100).toFixed(0);

          return (
            <div
              key={item.category}
              className="flex justify-between items-center"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    background:
                      chartColors.pie[index % chartColors.pie.length],
                  }}
                />

                <span className="text-sm text-text-primary capitalize">
                  {item.category}
                </span>
              </div>

              <span className="font-semibold text-text-secondary">
                {percentage}%
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}