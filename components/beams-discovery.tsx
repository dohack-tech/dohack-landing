import { useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";
import MovingHalo from "./moving-halo";

const eyesPos = [
  { x: 113, y: 85 },
  { x: 173, y: 75 },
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
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const [mouse, setMouse] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [trackingMouse, setTrackingMouse] = useState(false);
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
      <div className="absolute overflow-hidden z-20 top-0 left-0 right-0 bottom-0">
        {!isMobile && !!apolloPos && mouse && (
          <svg
            className="w-full h-full"
            style={{
              opacity: trackingMouse && mouse ? 1 : 0,
              transition: "all 0.7s",
            }}
          >
            <polygon
              fill="white"
              points={`${apolloPos.x + eyesPos[0].x},${
                apolloPos.y + eyesPos[0].y
              } ${mouse.x - WIDTH - SEPARATION},${
                mouse.y + WIDTH + SEPARATION
              } ${mouse.x - SEPARATION},${mouse.y + SEPARATION}`}
            />
            <polygon
              fill="white"
              points={`${apolloPos.x + eyesPos[1].x},${
                apolloPos.y + eyesPos[1].y
              } ${mouse.x + WIDTH + SEPARATION},${
                mouse.y - WIDTH - SEPARATION
              } ${mouse.x + SEPARATION},${mouse.y - SEPARATION}`}
            />
          </svg>
        )}
      </div>
      {!isMobile && (
        <MovingHalo
          className="absolute right-0 bottom-0 z-20"
          onSolved={onSolved}
        />
      )}
      {children}
    </div>
  );
}
