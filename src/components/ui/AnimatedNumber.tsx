import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export default function AnimatedNumber({
  value,
  duration = 1.2,
  prefix = "",
  suffix = "",
  decimals = 0,
}: Props) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplay(Number(latest.toFixed(decimals)));
      },
    });

    return controls.stop;
  }, [value, duration, decimals]);

  return (
    <motion.span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </motion.span>
  );
}