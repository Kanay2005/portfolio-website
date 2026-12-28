"use client";

import { type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

/**
 * A small paper label. Its drawing plays, stop-motion style, while it or the
 * folder or row around it is hovered (see `.sticker` in globals.css). Touch
 * screens have no hover, so there it plays for a moment when it scrolls into
 * view. With a mouse it can be picked up, and springs back when let go.
 */
export default function Sticker({
  children,
  className = "",
  tilt = 0,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!ref.current || !window.matchMedia("(hover: none)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLive(true);
        clearTimeout(timer);
        timer = setTimeout(() => setLive(false), 2600);
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const down = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    start.current = { x: event.clientX, y: event.clientY };
    moved.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => {
    if (!start.current) return;
    const x = event.clientX - start.current.x;
    const y = event.clientY - start.current.y;
    if (!moved.current && Math.hypot(x, y) < 5) return;
    moved.current = true;
    setOffset({ x, y });
  };
  const release = () => {
    start.current = null;
    setOffset(null);
  };
  // Letting go of a dragged sticker shouldn't open the folder it's stuck to.
  const click = (event: MouseEvent) => {
    if (!moved.current) return;
    moved.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`sticker label-paper ${className}`}
      data-live={live || undefined}
      data-held={offset ? true : undefined}
      style={{ "--tilt": `${tilt}deg`, translate: offset ? `${offset.x}px ${offset.y}px` : undefined } as CSSProperties}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onClickCapture={click}
    >
      {children}
    </span>
  );
}
