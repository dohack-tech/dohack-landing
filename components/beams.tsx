import Image from "next/image";
import { MouseEventHandler, useState } from "react";
import apolloStatue1 from "../public/apolloStatue1.png";

export default function Beams({ children }) {
  const [trackingMouse, setTrackingMouse] = useState(false);
  const [mousePos, setMousePos] = useState(null);
  const handleMouseLeave = () => {
    setTrackingMouse(false);
  };
  const handleMouseEnter = () => {
    setTrackingMouse(true);
  };
  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    // TODO: we could animate this values
    setMousePos({
      x: e.pageX,
      y: e.pageY,
    });
  };

  return (
    <div
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseOver={handleMouseEnter}
      onMouseOut={handleMouseLeave}
    >
      <div className="absolute overflow-hidden -z-1 top-0 left-0 right-0 bottom-0">
        <Image src={apolloStatue1} alt="" layout="fill" objectFit="cover" />
        {trackingMouse && mousePos && (
          <svg className="w-full h-full">
            <line
              strokeLinecap="round"
              x1="0"
              y1="0"
              x2={mousePos.x - 20}
              y2={mousePos.y + 20}
              style={{ stroke: "white", strokeWidth: 5 }}
            />
            <line
              strokeLinecap="round"
              x1="20"
              y1="0"
              x2={mousePos.x + 20}
              y2={mousePos.y - 40}
              style={{ stroke: "white", strokeWidth: 5 }}
            />
          </svg>
        )}
      </div>
      {children}
    </div>
  );
}
