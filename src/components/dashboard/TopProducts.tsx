import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

import type { TopProduct } from "../../types/dashboard";

interface Props {
  data: TopProduct[];
}

export default function TopProducts({ data }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="
        bg-card-bg
        border border-border
        rounded-2xl
        shadow-md
        p-6
        h-full
        flex flex-col
      "
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">
          Top Productos
        </h2>

        <TrendingUp className="w-4 h-4 text-green-500" />
      </div>

      {/* LISTA */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {data.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between"
          >
            {/* IZQUIERDA */}
            <div className="flex items-center gap-3">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="
                        w-12
                        h-12
                        rounded-lg
                        object-cover
                        border
                        border-border
                        bg-white
                    "
              />

              <div>
                <p className="text-sm font-medium text-text-primary">
                  {product.title}
                </p>
                <p className="text-xs text-text-secondary">
                  {product.sales} ventas
                </p>
              </div>
            </div>

            {/* DERECHA */}
            <div className="text-right">
              <p className="text-sm font-semibold text-text-primary">
                ${product.revenue.toLocaleString()}
              </p>
              <p className="text-xs text-text-secondary">
                revenue
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}