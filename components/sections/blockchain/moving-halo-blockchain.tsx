import { useEffect } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";
import halo from "../../../public/halo.png";

const HALO_STEPS = [
  { time: 0.05, opacity: 1 },
  { time: 0.075, opacity: 0 },
  { time: 0.1, x: "0%", y: "0%" },
  { time: 0.16, x: "20%", y: "20%" },
  { time: 0.22, x: "60%", y: "30%" },
  { time: 0.28, x: "100%", y: "80%" },
  { time: 0.34, x: "50%", y: "130%" },
  { time: 0.4, x: "30%", y: "90%" },
  { time: 0.46, x: "60%", y: "125%" },
  { time: 0.52, x: "30%", y: "180%" },
  { time: 0.6, x: "10%", y: "150%" },
  { time: 0.66, x: "60%", y: "120%" },
  { time: 0.72, x: "50%", y: "90%" },
  { time: 0.78, x: "20%", y: "60%" },
  { time: 0.84, x: "70%", y: "100%" },
  { time: 0.9, x: "30%", y: "100%" },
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

export default function MovingHaloBlockchain({
  className,
}: {
  className?: string;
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
          width={300}
          height={300}
          src={halo}
          alt=""
        />
      </motion.div>
    </motion.div>
  );
}
