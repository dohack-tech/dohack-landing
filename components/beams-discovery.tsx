import { useRef, useState } from "react";
import useMouse from "@react-hook/mouse-position";
import MovingHalo from "./moving-halo";

const eyesPos = [
  { x: 545, y: 250 },
  { x: 605, y: 240 },
];

const WIDTH = 10;
const SEPARATION = 20;

export default function BeamsDiscovery({
  onSolved,
  children,
}: {
  onSolved: () => void;
  children: React.ReactNode;
}) {
  const [trackingMouse, setTrackingMouse] = useState(false);
  const containerRef = useRef<HTMLDivElement | undefined>();

  const mouse = useMouse(containerRef, {
    enterDelay: 0,
    leaveDelay: 0,
  });

  console.log(mouse.x, mouse.y);

  const mousePos = mouse && {
    x: Math.max(800, mouse.x),
    y: Math.max(100, mouse.y),
  };

  return (
    <div
      className="relative"
      ref={containerRef}
      onMouseEnter={() => setTrackingMouse(true)}
      onMouseLeave={() => setTrackingMouse(false)}
    >
      <div className="absolute overflow-hidden z-20 top-0 left-0 right-0 bottom-0">
        {trackingMouse && mousePos && (
          <svg className="w-full h-full">
            <polygon
              fill="white"
              points={`${eyesPos[0].x},${eyesPos[0].y} ${
                mousePos.x - WIDTH - SEPARATION
              },${mousePos.y + WIDTH + SEPARATION} ${mousePos.x - SEPARATION},${
                mousePos.y + SEPARATION
              }`}
            />
            <polygon
              fill="white"
              points={`${eyesPos[1].x},${eyesPos[1].y} ${
                mousePos.x + WIDTH + SEPARATION
              },${mousePos.y - WIDTH - SEPARATION} ${mousePos.x + SEPARATION},${
                mousePos.y - SEPARATION
              }`}
            />
          </svg>
        )}
      </div>
      <MovingHalo
        className="absolute right-0 bottom-0 z-20"
        onSolved={onSolved}
      />
      {children}
    </div>
  );
}
