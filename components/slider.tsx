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
          containerClassName || "min-w-[300%] md:min-w-[200%] lg:min-w-[150%]"
        }`}
      >
        {children}
      </div>
      <div
        className={`logo-slider-container ${
          containerClassName || "min-w-[300%] md:min-w-[200%] lg:min-w-[150%]"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
