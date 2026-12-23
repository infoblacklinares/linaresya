"use client";

import { Children, useCallback, useEffect, useMemo, useRef } from "react";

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
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const suppressClickRef = useRef(false);
  const items = useMemo(() => Children.toArray(children), [children]);
  const shouldLoop = items.length > 1;

  const pauseForInteraction = useCallback((duration = 5000) => {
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

    const firstGroup = el.querySelector<HTMLElement>("[data-marquee-group='true']");
    const loopDistance = firstGroup ? firstGroup.getBoundingClientRect().width + 12 : 0;

    // Empezamos en el grupo central. Así también existe contenido hacia atrás
    // y el usuario puede retroceder desde el primer negocio visible.
    if (shouldLoop && loopDistance > 0) el.scrollLeft = loopDistance;

    let raf = 0;
    let lastTime = 0;
    const step = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = Math.min(time - lastTime, 32);
      lastTime = time;

      if (!hoveredRef.current && !interactingRef.current && !dragRef.current.active && el.scrollWidth > el.clientWidth + 2) {
        el.scrollLeft += speed * (delta / 16);

        if (shouldLoop && loopDistance > 0) {
          if (el.scrollLeft >= loopDistance * 2) el.scrollLeft -= loopDistance;
          if (el.scrollLeft <= 0) el.scrollLeft += loopDistance;
        } else if (!shouldLoop && el.scrollLeft >= el.scrollWidth - el.clientWidth) {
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
  }, [speed, shouldLoop, items.length]);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || event.pointerType === "pen") hoveredRef.current = true;
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
    if (dragRef.current.active) {
      dragRef.current.active = false;
      pauseForInteraction(1200);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pauseForInteraction(5000);
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const distance = event.clientX - dragRef.current.startX;
    if (Math.abs(distance) > 4) dragRef.current.moved = true;
    if (dragRef.current.moved) {
      event.preventDefault();
      event.currentTarget.scrollLeft = dragRef.current.startScroll - distance;
    }
  };

  const finishPointer = () => {
    if (!dragRef.current.active) return;
    const didMove = dragRef.current.moved;
    dragRef.current.active = false;
    if (didMove) {
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 120);
    }
    pauseForInteraction(5000);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    pauseForInteraction(5000);
    const amount = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (amount !== 0) {
      event.preventDefault();
      event.currentTarget.scrollLeft += amount;
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      pauseForInteraction(5000);
      el.scrollLeft -= 180;
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      pauseForInteraction(5000);
      el.scrollLeft += 180;
    } else if (event.key === "Home" || event.key === "End") {
      pauseForInteraction(5000);
    }
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  const group = (copy: string) => (
    <div
      key={copy}
      data-marquee-group="true"
      className="flex w-max shrink-0 gap-3"
      aria-hidden={copy !== "main" ? true : undefined}
    >
      {items}
    </div>
  );

  return (
    <div
      ref={scrollerRef}
      tabIndex={0}
      role="region"
      aria-label="Carrusel de negocios. Arrastra con el mouse o desliza con el dedo para avanzar y retroceder."
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      onClickCapture={handleClickCapture}
      className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2"
      style={{
        scrollBehavior: "auto",
        WebkitOverflowScrolling: "touch",
        overscrollBehaviorX: "contain",
        touchAction: "pan-x pan-y",
        cursor: "grab",
      }}
    >
      {shouldLoop ? <>{group("before")}{group("main")}{group("after")}</> : group("main")}
    </div>
  );
}
