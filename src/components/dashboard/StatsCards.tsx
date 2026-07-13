import { motion } from "framer-motion";
import Sparkline from "./Sparkline";
import type { KPI } from "../../types/dashboard";

export default function StatsCards({
  data,
}: {
  data: KPI[];
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-6">
      {data.map((kpi, i) => {
        const Icon = kpi.icon;

        return (
          <motion.div
            key={kpi.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{
              y: -5,
              scale: 1.02,
            }}
            className="
            bg-card-bg
            border
            border-border
            rounded-2xl
            p-5
            shadow-md
            transition-all
            "
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className={`
                  w-11
                  h-11
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  ${kpi.trend === "up"
                    ? "bg-success-soft text-success"
                    : "bg-danger-soft text-danger"
                  }
                `}
              >
                <Icon size={20} />
              </div>

              <span className="text-sm text-text-secondary">
                {kpi.title}
              </span>
            </div>

            <h2 className="text-3xl font-bold text-text-primary">
              <p className="text-3xl font-bold">
                {kpi.displayValue}
              </p>
            </h2>

            <div className="my-4">
              <Sparkline
                data={kpi.history}
                trend={kpi.trend}
              />
            </div>

            <div className="flex items-center justify-between">
              <span
                className={`font-semibold ${kpi.trend === "up"
                  ? "text-success"
                  : "text-danger"
                  }`}
              >
                {kpi.trend === "up" ? "▲" : "▼"}{" "}
                {kpi.percentage}%
              </span>

              <span className="text-xs text-text-secondary">
                Últimos 30 días
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}