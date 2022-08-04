import { ReactNode } from "react";

export default function Slider({
  children,
  className = "",
  containerClassName = "",
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <div className={`logo-slider py-16 ${className}`}>
      <div className={`logo-slider-container min-w-full ${containerClassName}`}>
        {children}
      </div>
      <div className={`logo-slider-container min-w-full ${containerClassName}`}>
        {children}
      </div>
    </div>
  );
}
