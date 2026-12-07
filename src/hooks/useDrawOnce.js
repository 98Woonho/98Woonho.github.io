import { useLayoutEffect, useRef } from "react";

/** 구조도가 처음 보일 때만 연결선을 그린다. 텍스트와 접점은 항상 표시한다. */
export default function useDrawOnce() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      element.dataset.draw = "complete";
      observer.disconnect();
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

    const onMotionChange = () => {
      if (!motion.matches) return;
      element.dataset.draw = "complete";
      observer.disconnect();
    };

    element.dataset.draw = "pending";
    observer.observe(element);
    motion.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
      delete element.dataset.draw;
    };
  }, []);

  return ref;
}
