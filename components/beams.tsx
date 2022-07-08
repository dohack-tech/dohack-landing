import Image from "next/image";
import { MouseEventHandler, useRef, useState } from "react";
// import apolloStatueHead from "../public/apolloStatueHead.png";

const eyesPos = [
  { x: 340, y: 340 },
  { x: 405, y: 325 },
];

const WIDTH = 10;
const SEPARATION = 20;

export default function Beams({ children }) {
  const [trackingMouse, setTrackingMouse] = useState(false);
  const [mousePos, setMousePos] = useState(null);
  const containerRef = useRef<HTMLDivElement | undefined>();
  const handleMouseLeave = () => {
    setTrackingMouse(false);
  };
  const handleMouseEnter = () => {
    setTrackingMouse(true);
  };
  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    // TODO: we could animate this values
    setMousePos({
      x: -containerRef.current?.offsetLeft + e.pageX,
      y: -containerRef.current?.offsetTop + e.pageY,
    });
  };

  return (
    <div
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseOver={handleMouseEnter}
      onMouseOut={handleMouseLeave}
      ref={containerRef}
    >
      <div className="absolute overflow-hidden z-20 top-0 left-0 right-0 bottom-0">
        {/* <Image src={apolloStatueHead} alt="Statue of Apollo" layout="fill" objectFit="cover" /> */}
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
      {children}
    </div>
  );
}
