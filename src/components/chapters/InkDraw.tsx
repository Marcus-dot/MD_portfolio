"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Starts the pen once the drawing is half on screen: adds `on`, which
   globals.css turns into the stroke-by-stroke draw. Once only. */
export default function InkDraw({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("on");
        io.disconnect();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`ink ${className}`}>
      {children}
    </div>
  );
}
