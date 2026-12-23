"use client";

import { Children, useEffect, useMemo, useRef } from "react";

/**
 * Carrusel nativo: el usuario siempre tiene control horizontal en ambos sentidos.
 * El autoplay solo avanza cuando el carrusel no está siendo usado.
 */
export default function MarqueeRow({
  children,
  speed = 0.45,
}: {
  children: React.ReactNode;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const items = useMemo(() => Children.toArray(children), [children]);
  const looping = items.length > 1;
  const hovered = useRef(false);
  const touching = useRef(false);
  const dragging = useRef(false);
  const interactingUntil = useRef(0);
  const dragStart = useRef({ x: 0, scroll: 0 });
  const loopWidth = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const group = el.querySelector<HTMLElement>("[data-marquee-group='main']");
      loopWidth.current = group ? group.getBoundingClientRect().width + 12 : 0;
      if (looping && loopWidth.current > 0 && el.scrollLeft < loopWidth.current * 0.5) {
        el.scrollLeft = loopWidth.current;
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    const group = el.querySelector<HTMLElement>("[data-marquee-group='main']");
    if (group) observer.observe(group);

    let raf = 0;
    let previous = 0;
    const tick = (now: number) => {
      if (!previous) previous = now;
      const dt = Math.min(now - previous, 32);
      previous = now;

      const userIsUsing = hovered.current || touching.current || dragging.current || now < interactingUntil.current;
      if (!userIsUsing && el.scrollWidth > el.clientWidth + 2) {
        el.scrollLeft += speed * (dt / 16);

        const width = loopWidth.current;
        if (looping && width > 0) {
          // Reubica entre copias idénticas solo cuando el usuario no está interactuando.
          if (el.scrollLeft >= width * 2) el.scrollLeft -= width;
          if (el.scrollLeft < width * 0.25) el.scrollLeft += width;
        } else if (!looping && el.scrollLeft >= el.scrollWidth - el.clientWidth) {
          el.scrollLeft = 0;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [looping, speed, items.length]);

  const pauseBriefly = (ms = 4500) => {
    interactingUntil.current = performance.now() + ms;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    pauseBriefly();
    dragging.current = true;
    dragStart.current = { x: e.clientX, scroll: e.currentTarget.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    e.preventDefault();
    e.currentTarget.scrollLeft = dragStart.current.scroll - (e.clientX - dragStart.current.x);
    pauseBriefly();
  };

  const onPointerUp = () => {
    dragging.current = false;
    pauseBriefly(1200);
  };

  // Touch tiene su propio ciclo: no usamos pointercancel para liberar el dedo,
  // porque el navegador puede emitirlo al iniciar el scroll nativo horizontal.
  const onTouchStart = () => {
    touching.current = true;
    interactingUntil.current = Number.POSITIVE_INFINITY;
  };

  const onTouchMove = () => {
    // Mientras el dedo siga apoyado, el autoplay queda completamente bloqueado.
    touching.current = true;
    interactingUntil.current = Number.POSITIVE_INFINITY;
  };

  const onTouchEnd = () => {
    touching.current = false;
    pauseBriefly(2200);
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Deja pasar el scroll horizontal nativo del trackpad. La rueda vertical
    // se convierte en desplazamiento horizontal para mouse tradicional.
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
      e.preventDefault();
      e.currentTarget.scrollLeft += e.deltaY;
    }
    pauseBriefly();
  };

  const renderGroup = (name: string, hidden = false) => (
    <div
      key={name}
      data-marquee-group={name}
      className="flex w-max shrink-0 gap-3"
      aria-hidden={hidden || undefined}
    >
      {items}
    </div>
  );

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="region"
      aria-label="Negocios. Desliza horizontalmente hacia la izquierda o derecha. Con mouse, mantén presionado y arrastra."
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hovered.current = true;
      }}
      onPointerLeave={() => {
        hovered.current = false;
        dragging.current = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      onWheel={onWheel}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") pauseBriefly();
      }}
      className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2"
      style={{
        overflowY: "hidden",
        scrollBehavior: "auto",
        WebkitOverflowScrolling: "touch",
        overscrollBehaviorX: "auto",
        touchAction: "pan-x",
        cursor: "grab",
        userSelect: "none",
      }}
    >
      {looping ? (
        <>
          {renderGroup("before", true)}
          {renderGroup("main")}
          {renderGroup("after", true)}
        </>
      ) : renderGroup("main")}
    </div>
  );
}
