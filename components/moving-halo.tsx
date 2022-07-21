import { useEffect } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";
import halo from "../public/halo.png";

const HALO_STEPS = [
  { time: 0.05, opacity: 1 },
  { time: 0.1, opacity: 0 },
  { time: 0.15, opacity: 1 },
  { time: 0.2, opacity: 0 },
  { time: 0.25, x: "0%", y: "0%" },
  { time: 0.4, x: "-20%", y: "-150%" },
  { time: 0.5, x: "-30%", y: "-300%" },
  { time: 0.6, x: "-100%", y: "-200%" },
  { time: 0.65, x: "-150%", y: "-180%" },
  { time: 0.7, x: "-185%", y: "-150%" },
  { time: 0.8, x: "-150%", y: "-150%" },
  { time: 0.9, x: "-130%", y: "-80%" },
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
        duration: 15,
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
