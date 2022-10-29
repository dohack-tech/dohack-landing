// import { useInView } from "framer-motion";
import React, { ComponentProps, useRef } from "react";

type Direction = "top" | "right" | "bottom" | "left";
const translateFrom: Record<Direction, string> = {
  top: "translateY(-200px)",
  right: "translateX(200px)",
  bottom: "translateY(200px)",
  left: "translateX(-200px)",
};

interface Props extends ComponentProps<"div"> {
  from?: Direction;
  children: React.ReactNode;
  className?: string;
  margin?: string;
  Tag?: "div" | "h1" | "h2" | "span";
}

export default function Appear({
  from,
  children,
  className = "",
  margin = "100px",
  Tag = "div",
  ...props
}: Props) {
  const ref = useRef(null);
  // const isInView = useInView(ref, { once: true, margin });
  const isInView = true;
  return (
    <Tag
      ref={ref}
      className={`block ${className}`}
      style={{
        ...(from ? { transform: isInView ? "none" : translateFrom[from] } : {}),
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
