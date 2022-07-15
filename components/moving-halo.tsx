import { useEffect } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";
import halo from "../public/halo.png";

const HALO_ANIMATION = (restart = false) => ({
  x: [
    ...(restart ? [null] : []),
    "0%",
    "-400%",
    "-250%",
    "-180%",
    "-170%",
    "-350%",
    "-400%",
  ],
  y: [
    ...(restart ? [null] : []),
    "0%",
    "-200%",
    "-190%",
    "-180%",
    "-160%",
    "-140%",
    "-200%",
  ],
});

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
      transition={{ duration: 10, repeat: Infinity, repeatDelay: 2 }}
    >
      <Image
        className="pointer-events-none select-none"
        width={200}
        height={200}
        src={halo}
        alt=""
      />
    </motion.div>
  );
}
