import { ReactNode } from "react";

export default function Slider({
  children,
  className = "",
  containerClassName = "",
  hideFade,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  hideFade?: boolean;
}) {
  return (
    <div
      className={`logo-slider ${
        hideFade ? "" : "logo-slider-fade"
      } py-16 ${className}`}
    >
      <div
        className={`logo-slider-container ${
          containerClassName || "min-w-full"
        }`}
      >
        {children}
      </div>
      <div
        className={`logo-slider-container ${
          containerClassName || "min-w-full"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
