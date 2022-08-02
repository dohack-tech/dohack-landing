import { useRef, useState } from "react";
import Appear from "./appear";
import MovingHalo from "./moving-halo";

const eyesPos = [
  { x: 113, y: 363 },
  { x: 173, y: 353 },
];

const WIDTH = 10;
const SEPARATION = 20;

export default function BeamsDiscovery({
  onSolved,
  children,
  apolloPos,
}: {
  onSolved: () => void;
  children: React.ReactNode;
  apolloPos: {
    x: number;
    y: number;
  };
}) {
  const [mouse, setMouse] = useState<{ x: number; y: number }>({
    x: 1600,
    y: 700,
  });
  const [trackingMouse, setTrackingMouse] = useState(true);
  const containerRef = useRef<HTMLDivElement | undefined>();

  return (
    <div
      className="relative"
      ref={containerRef}
      onMouseMove={(e) => {
        if (trackingMouse)
          setMouse({
            x: -containerRef.current?.offsetLeft + e.pageX,
            y: -containerRef.current?.offsetTop + e.pageY,
          });
      }}
      onMouseEnter={() => setTrackingMouse(true)}
      onMouseLeave={() => setTrackingMouse(false)}
    >
      <Appear
        className="absolute overflow-hidden z-20 top-0 left-0 right-0 bottom-0"
        aria-hidden
      >
        {!!apolloPos && mouse && (
          <svg
            className="hidden md:block w-full h-full"
            style={{
              opacity: trackingMouse && mouse ? 1 : 0,
              transition: "all 0.7s",
            }}
          >
            <polygon
              fill="white"
              points={`${apolloPos.x + eyesPos[0].x},${eyesPos[0].y} ${
                mouse.x - WIDTH - SEPARATION
              },${mouse.y + WIDTH + SEPARATION} ${mouse.x - SEPARATION},${
                mouse.y + SEPARATION
              }`}
            />
            <polygon
              fill="white"
              points={`${apolloPos.x + eyesPos[1].x},${eyesPos[1].y} ${
                mouse.x + WIDTH + SEPARATION
              },${mouse.y - WIDTH - SEPARATION} ${mouse.x + SEPARATION},${
                mouse.y - SEPARATION
              }`}
            />
          </svg>
        )}
      </Appear>
      <MovingHalo
        className="hidden md:block absolute right-0 bottom-28 z-20"
        onSolved={onSolved}
      />
      {children}
    </div>
  );
}
