import { useEffect } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";
import halo from "../public/halo.png";

const HALO_STEPS = [
  { time: 0.05, opacity: 1 },
  { time: 0.075, opacity: 0 },
  { time: 0.1, x: "0%", y: "0%" }, // 1
  { time: 0.16, x: "-110%", y: "-50%" },
  { time: 0.22, x: "-160%", y: "-120%" }, // 3 / 10
  { time: 0.28, x: "-190%", y: "-190%" },
  { time: 0.34, x: "-165%", y: "-230%" },
  { time: 0.4, x: "-110%", y: "-250%" },
  { time: 0.46, x: "-60%", y: "-225%" },
  { time: 0.52, x: "-30%", y: "-180%" },
  { time: 0.6, x: "-100%", y: "-150%" },
  { time: 0.66, x: "-160%", y: "-120%" }, // 3 / 10
  { time: 0.72, x: "-250%", y: "-110%" },
  { time: 0.78, x: "-190%", y: "-80%" },
  { time: 0.84, x: "-100%", y: "-40%" },
  { time: 0.9, x: "-30%", y: "-20%" },
  { time: 1, x: "0%", y: "0%" },
];

const HALO_ANIMATION = (restart = false) => ({
  x: [...(restart ? [null] : []), ...HALO_STEPS.map((step) => step.x || "0%")],
  y: [...(restart ? [null] : []), ...HALO_STEPS.map((step) => step.y || "0%")],
  opacity: [
    ...(restart ? [null] : []),
    ...HALO_STEPS.map((step) => step.opacity ?? 1),
  ],
});

const TIMES = (restart = false) => [
  ...(restart ? [1] : []),
  ...HALO_STEPS.map((step) => step.time ?? 1),
];

export default function MovingHalo({
  className,
  onSolved,
}: {
  className?: string;
  onSolved: () => void;
}) {
  const controls = useAnimationControls();

  useEffect(() => {
    controls.start(HALO_ANIMATION());
  }, [controls]);

  return (
    <motion.div
      aria-hidden
      className={className}
      animate={controls}
      onHoverStart={() => {
        controls.stop();
        controls.start({ scale: 1.5, transition: { duration: 1 } }).then(() => {
          onSolved();
        });
      }}
      onHoverEnd={() => {
        controls.start({ scale: 1, transition: { duration: 0.5 } });
        controls.start(HALO_ANIMATION(true));
      }}
      transition={{
        duration: 25,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: 1,
        times: TIMES(),
      }}
    >
      <motion.div
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
      >
        <Image
          className="pointer-events-none select-none"
          width={200}
          height={200}
          src={halo}
          alt=""
        />
      </motion.div>
    </motion.div>
  );
}
