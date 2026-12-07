import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** 스크롤 위치만 DOM에 반영해, 스크롤마다 페이지를 다시 렌더링하지 않는다. */
export default function ScrollProgress() {
  const ref = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    let frame = null;

    const update = () => {
      frame = null;
      const root = document.documentElement;
      const distance = root.scrollHeight - root.clientHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      bar.style.setProperty("--scroll-progress", String(progress));
    };
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    // 데모 재생·이미지 로딩 등으로 본문 길이가 달라져도 비율을 다시 계산한다.
    const observer = "ResizeObserver" in window ? new ResizeObserver(schedule) : null;
    observer?.observe(document.documentElement);
    observer?.observe(document.body);
    document.addEventListener("load", schedule, true);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("load", schedule, true);
      observer?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return <span ref={ref} className="scroll-progress" aria-hidden="true" />;
}
