"use client";

import { Children, useCallback, useEffect, useMemo, useRef } from "react";

/**
 * Carrusel automático, pero siempre controlable manualmente.
 * Al tocar, arrastrar, usar la rueda o navegar con flechas, detiene
 * el autoplay unos segundos para que el usuario pueda retroceder/avanzar.
 */
export default function MarqueeRow({
  children,
  speed = 0.55,
}: {
  children: React.ReactNode;
  speed?: number;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);
  const interactingRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const items = useMemo(() => Children.toArray(children), [children]);
  const shouldDuplicate = items.length > 1;

  const pauseForInteraction = useCallback((duration = 6500) => {
    interactingRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      interactingRef.current = false;
      resumeTimerRef.current = null;
    }, duration);
  }, []);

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

      if (!hoveredRef.current && !interactingRef.current && el.scrollWidth > el.clientWidth + 2) {
        const firstGroup = el.firstElementChild as HTMLElement | null;
        const loopPoint = firstGroup
          ? firstGroup.getBoundingClientRect().width + 12
          : el.scrollWidth / (shouldDuplicate ? 2 : 1);

        el.scrollLeft += speed * (delta / 16);

        if (shouldDuplicate && loopPoint > 0 && el.scrollLeft >= loopPoint) {
          el.scrollLeft -= loopPoint;
        } else if (!shouldDuplicate && el.scrollLeft >= el.scrollWidth - el.clientWidth) {
          el.scrollLeft = 0;
        }
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [speed, shouldDuplicate, items.length]);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || event.pointerType === "pen") {
      hoveredRef.current = true;
    }
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
    // Si el usuario estaba arrastrando, mantenemos una pausa breve al soltar.
    pauseForInteraction(1800);
  };

  const handlePointerDown = () => pauseForInteraction(6500);
  const handlePointerUp = () => pauseForInteraction(6500);
  const handleWheel = () => pauseForInteraction(6500);
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (["ArrowLeft", "ArrowRight", "Home", "End", " "].includes(event.key)) {
      pauseForInteraction(6500);
    }
  };

  return (
    <div
      ref={scrollerRef}
      tabIndex={0}
      role="region"
      aria-label="Carrusel de negocios. Puedes deslizar o usar las flechas para moverte."
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2"
      style={{
        scrollBehavior: "auto",
        WebkitOverflowScrolling: "touch",
        overscrollBehaviorX: "contain",
        touchAction: "pan-x pan-y",
      }}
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
