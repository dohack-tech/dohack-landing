import { useEffect, useLayoutEffect, useRef, useState } from "react";
import throttle from "lodash.throttle";

export default function usePosition<T extends HTMLElement>() {
  const elementRef = useRef<T | null>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    setRect(elementRef.current?.getBoundingClientRect());
    const updateRect = throttle((e: UIEvent) => {
      setRect(elementRef.current?.getBoundingClientRect());
    }, 100);
    window.addEventListener("resize", updateRect);

    return function cleanUp() {
      window.removeEventListener("resize", updateRect);
    };
  }, []);

  return [elementRef, rect] as const;
}
