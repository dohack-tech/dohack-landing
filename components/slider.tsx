import { ReactNode } from "react";

export default function Slider({ children }: { children: ReactNode }) {
  return (
    <div className="logo-slider py-16 md:pb-60">
      <div className="logo-slider-container">{children}</div>
      <div className="logo-slider-container">{children}</div>
    </div>
  );
}
