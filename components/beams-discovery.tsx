// import Image from "next/image";
import { useRef, useState } from "react";
import useMouse from "@react-hook/mouse-position";
// import apolloStatueHead from "../public/apolloStatueHead.png";

const eyesPos = [
  { x: 340, y: 340 },
  { x: 405, y: 325 },
];

const WIDTH = 10;
const SEPARATION = 20;

export default function BeamsDiscovery({ children }) {
  const [trackingMouse, setTrackingMouse] = useState(true);
  const containerRef = useRef<HTMLDivElement | undefined>();

  const mouse = useMouse(containerRef, {
    enterDelay: 100,
    leaveDelay: 100,
  });

  return (
    <div className="relative" ref={containerRef}>
      <div className="absolute overflow-hidden z-20 top-0 left-0 right-0 bottom-0">
        {/* <Image src={apolloStatueHead} alt="Statue of Apollo" layout="fill" objectFit="cover" /> */}
        {trackingMouse && mouse && (
          <svg className="w-full h-full">
            <polygon
              fill="white"
              points={`${eyesPos[0].x},${eyesPos[0].y} ${
                mouse.x - WIDTH - SEPARATION
              },${mouse.y + WIDTH + SEPARATION} ${mouse.x - SEPARATION},${
                mouse.y + SEPARATION
              }`}
            />
            <polygon
              fill="white"
              points={`${eyesPos[1].x},${eyesPos[1].y} ${
                mouse.x + WIDTH + SEPARATION
              },${mouse.y - WIDTH - SEPARATION} ${mouse.x + SEPARATION},${
                mouse.y - SEPARATION
              }`}
            />
          </svg>
        )}
      </div>
      {children}
    </div>
  );
}
