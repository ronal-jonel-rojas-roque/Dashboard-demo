import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  glowColor?: string;
  className?: string;
}

export default function GlowCard({
  children,
  glowColor = "#3b82f6",
  className = "",
}: Props) {
  return (
    <motion.div
      whileHover={{
        scale: 1.01,
        boxShadow: `0 0 25px ${glowColor}40`,
      }}
      transition={{ duration: 0.2 }}
      className={`
        relative
        rounded-2xl
        border border-border
        bg-card-bg
        overflow-hidden
        ${className}
      `}
    >
      {/* borde animado */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${glowColor}25, transparent 70%)`,
        }}
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}