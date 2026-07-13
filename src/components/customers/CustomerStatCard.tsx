import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color: string;
}

export default function CustomerStatCard({
  title,
  value,
  icon: Icon,
  color,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-card-bg border border-border rounded-2xl p-5 shadow-md"
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>

          <h2 className="text-2xl font-bold text-text-primary mt-2">
            {value}
          </h2>
        </div>

        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon size={22} style={{ color }} />
        </div>
      </div>
    </motion.div>
  );
}