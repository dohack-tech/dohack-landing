import { ReactNode } from "react";

export default function Slider({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`logo-slider py-16 ${className}`}>
      <div className="logo-slider-container">{children}</div>
      <div className="logo-slider-container">{children}</div>
    </div>
  );
}
