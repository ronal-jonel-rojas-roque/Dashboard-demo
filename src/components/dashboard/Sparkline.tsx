import { motion } from "framer-motion";

interface Props {
  data: number[];
  trend: "up" | "down";
}

export default function Sparkline({ data, trend }: Props) {
  const max = Math.max(...data);
  const min = Math.min(...data);

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;

      const y = 40 - ((value - min) / (max - min || 1)) * 30;

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="0 0 100 40"
      className="w-full h-10 overflow-visible"
    >
      <motion.polyline
        fill="none"
        stroke={trend === "up" ? "#22c55e" : "#ef4444"}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 1.2,
          ease: "easeInOut",
        }}
      />
    </svg>
  );
}