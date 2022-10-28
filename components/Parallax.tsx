import { ReactNode } from "react";

export function Parallax({ children }: any) {
  return <>{children}</>;
}

export function useParallax(...args: any[]) {
  return { ref: null };
}
