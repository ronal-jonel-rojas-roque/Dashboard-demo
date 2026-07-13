import { useState, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import type { Activity as ActivityType } from "../../types/dashboard";
import { timeAgo } from "../../utils/timeAgo";

interface Props {
  data: ActivityType[];
}

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 160,
      damping: 18,
    },
  },
};

export default function Activity({ data }: Props) {
  const [selectedActivity, setSelectedActivity] =
    useState<ActivityType | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };


  const getStyleByType = (type: string) => {
    const t = type.toLowerCase().trim();

    switch (t) {
      case "compra":
        return {
          bg: "bg-success-soft",
          text: "text-success",
          icon: "🛒",
          glow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]",
        };

      case "actualización":
        return {
          bg: "bg-primary-soft",
          text: "text-primary",
          icon: "🔄",
          glow: "shadow-[0_0_20px_rgba(59,130,246,0.25)]",
        };

      case "pedido":
        return {
          bg: "bg-warning-soft",
          text: "text-warning",
          icon: "📦",
          glow: "shadow-[0_0_20px_rgba(245,158,11,0.25)]",
        };

      case "pago":
        return {
          bg: "bg-success-soft",
          text: "text-success",
          icon: "💳",
          glow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]",
        };

      case "producto":
        return {
          bg: "bg-primary-soft",
          text: "text-primary",
          icon: "🛍️",
          glow: "shadow-[0_0_20px_rgba(59,130,246,0.25)]",
        };

      default:
        return {
          bg: "bg-gray-soft",
          text: "text-gray-500",
          icon: "👤",
          glow: "",
        };
    }
  };

  return (
    <div className="bg-card-bg rounded-xl shadow p-4 w-full h-full flex flex-col">
      {/* AUDIO */}
      <audio ref={audioRef} src="/click-soft.mp3" preload="auto" />

      <h2 className="text-lg text-center font-semibold mb-4 uppercase text-text-primary">
        Actividad reciente
      </h2>

      {/* LISTA */}
      <motion.div
        className="flex-1 overflow-y-auto space-y-4 px-2"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {data.map((itemData) => {
          const style = getStyleByType(itemData.type);

          return (
            <motion.div
              key={itemData.id}
              variants={item}
              whileHover={{ x: 6, scale: 1.004 }}
              className={`
                flex items-center justify-between
                border border-border
                rounded-lg
                px-4 py-3
                bg-card-bg/40
                backdrop-blur-md
                transition
                ${style.glow}
              `}
            >
              <div className="flex gap-4 items-center">
                <div
                  className={`w-9 h-9 rounded-full ${style.bg} flex items-center justify-center text-sm ${style.text}`}
                >
                  {style.icon}
                </div>

                <div>
                  <p className="text-sm">
                    <span className="font-bold text-text-primary">
                      {itemData.userName}
                    </span>{" "}
                    <span className={style.text}>
                      {itemData.action.toUpperCase()}
                    </span>
                  </p>
                  <div className="flex items-center gap-2"> 
                    <p className="text-xs text-text-secondary capitalize">
                      {itemData.type}
                    </p>
                    <p>
                      <span className="text-text-secondary">
                        {timeAgo(itemData.createdAt)}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center min-w-[70px]">
                <button
                  onClick={() => {
                    setSelectedActivity(itemData);
                    playSound();
                  }}
                  className="
                    text-xs
                    bg-primary/10
                    text-primary
                    px-3 py-1
                    rounded-md
                    hover:bg-primary/20
                    transition
                    w-full
                    text-center
                  "
                >
                  Ver
                </button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {selectedActivity && (() => {
          const style = getStyleByType(selectedActivity.type);

          return (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="absolute inset-0 bg-black/50"
                initial={{ backdropFilter: "blur(0px)" }}
                animate={{ backdropFilter: "blur(12px)" }}
                exit={{ backdropFilter: "blur(0px)" }}
              />

              <motion.div
                initial={{
                  scale: 0.85,
                  opacity: 0,
                  y: 20,
                  rotateX: 8,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 20,
                }}
                className={`
                  relative
                  bg-card-bg/80
                  backdrop-blur-xl
                  p-6
                  rounded-2xl
                  shadow-2xl
                  w-full max-w-sm
                  border border-border
                  ${style.glow}
                `}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-full ${style.bg} flex items-center justify-center text-lg ${style.text}`}
                  >
                    {style.icon}
                  </div>

                  <h3 className="text-lg font-bold text-text-primary">
                    Detalle de actividad
                  </h3>
                </div>

                <div className="space-y-3">
                  <p className={style.text}>
                    <strong className="text-text-primary">Acción:</strong>{" "}
                    {selectedActivity.type}
                  </p>

                  <p>
                    <strong className="text-text-primary">Usuario:</strong>{" "}
                    <span className="text-text-secondary">
                      {selectedActivity.userName}
                    </span>
                  </p>

                  <p className={style.text}>
                    <strong className="text-text-primary">
                      Descripción:
                    </strong>{" "}
                    {selectedActivity.action}
                  </p>

                  <p>
                    <strong className="text-text-primary">Hora:</strong>{" "}
                    <span className="text-text-secondary">
                       {timeAgo(selectedActivity.createdAt)}
                    </span>
                  </p>
                </div>

                <motion.button
                  onClick={() => setSelectedActivity(null)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-6 w-full bg-primary text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Cerrar
                </motion.button>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}