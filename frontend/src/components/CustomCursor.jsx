import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;
    setEnabled(true);

    let ringX = 0, ringY = 0, targetX = 0, targetY = 0;
    let raf;

    const move = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetX}px, ${targetY}px) translate(-50%, -50%)`;
      }
    };

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(animateRing);
    };

    const onOver = (e) => {
      const interactive = e.target.closest("a, button, [data-cursor='view'], input, textarea");
      if (!ringRef.current) return;
      if (interactive?.dataset.cursor === "view") {
        ringRef.current.style.width = "64px";
        ringRef.current.style.height = "64px";
        ringRef.current.textContent = "VIEW";
      } else if (interactive) {
        ringRef.current.style.width = "48px";
        ringRef.current.style.height = "48px";
        ringRef.current.textContent = "";
      } else {
        ringRef.current.style.width = "34px";
        ringRef.current.style.height = "34px";
        ringRef.current.textContent = "";
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div
        ref={ringRef}
        className="cursor-ring flex items-center justify-center font-mono text-[9px] tracking-wide text-indigo"
      />
    </>
  );
}
