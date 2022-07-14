import { useEffect } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";
import halo from "../public/halo.png";

export default function MovingHalo({ onSolved }: { onSolved: () => void }) {
  const controls = useAnimationControls();

  useEffect(() => {
    controls.start({
      x: ["400%", "250%", "180%", "170%", "350%", "400%"],
      y: ["200%", "190%", "180%", "160%", "140%", "200%"],
    });
  }, [controls]);

  return (
    <motion.div
      animate={controls}
      onHoverStart={() => {
        controls.stop();
        controls.start({ scale: 2, transition: { duration: 1 } }).then(() => {
          onSolved();
        });
      }}
      onHoverEnd={() => {
        controls.start({ scale: 1, transition: { duration: 0.5 } });
        controls.start({
          x: [null, "400%", "250%", "180%", "170%", "350%", "400%"],
          y: [null, "200%", "190%", "180%", "160%", "140%", "200%"],
        });
      }}
      className="absolute mix-blend-difference z-20"
      transition={{ duration: 10, repeat: Infinity, repeatDelay: 2 }}
    >
      <Image
        className="pointer-events-none select-none"
        width={150}
        height={150}
        src={halo}
        alt=""
      />
    </motion.div>
  );
}
