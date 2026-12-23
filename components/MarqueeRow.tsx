"use client";

import { Children, useEffect, useMemo, useRef } from "react";

/**
 * Carrusel horizontal con auto-scroll continuo.
 * Duplica el grupo cuando hay más de una tarjeta para mantener el loop.
 * En móvil sigue permitiendo swipe; en escritorio se pausa al pasar el cursor.
 */
export default function MarqueeRow({
  children,
  speed = 0.55,
}: {
  children: React.ReactNode;
  speed?: number;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const items = useMemo(() => Children.toArray(children), [children]);
  const shouldDuplicate = items.length > 1;

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let raf = 0;
    let lastTime = 0;
    const step = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = Math.min(time - lastTime, 32);
      lastTime = time;

      if (!pausedRef.current && el.scrollWidth > el.clientWidth + 2) {
        const firstGroup = el.firstElementChild as HTMLElement | null;
        const secondGroup = firstGroup?.nextElementSibling as HTMLElement | null;
        const gap = 12;
        const loopPoint = firstGroup
          ? firstGroup.getBoundingClientRect().width + gap
          : el.scrollWidth / (shouldDuplicate ? 2 : 1);

        // Con un solo negocio se desplaza hasta el final y vuelve al inicio,
        // sin clonar la tarjeta ni mostrarla repetida.
        el.scrollLeft += speed * (delta / 16);
        if (shouldDuplicate && loopPoint > 0 && el.scrollLeft >= loopPoint) {
          el.scrollLeft -= loopPoint;
        } else if (!shouldDuplicate && el.scrollLeft >= el.scrollWidth - el.clientWidth) {
          el.scrollLeft = 0;
        }
        void secondGroup;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [speed, shouldDuplicate, items.length]);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  return (
    <div
      ref={scrollerRef}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onPointerDown={pause}
      onPointerUp={resume}
      onPointerCancel={resume}
      className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2"
      style={{ scrollBehavior: "auto", WebkitOverflowScrolling: "touch" }}
    >
      <div className="flex w-max shrink-0 gap-3">{items}</div>
      {shouldDuplicate && (
        <div className="flex w-max shrink-0 gap-3" aria-hidden="true">
          {items}
        </div>
      )}
    </div>
  );
}
