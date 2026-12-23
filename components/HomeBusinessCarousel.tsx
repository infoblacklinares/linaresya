"use client";

import Link from "next/link";
import { BadgeCheck, ArrowUpRight, Crown } from "lucide-react";
import { useEffect, useRef } from "react";

export type HomeBusinessSlide = {
  id: string;
  nombre: string;
  slug: string;
  categoriaSlug: string;
  categoriaNombre: string;
  descripcion: string | null;
  foto: string;
  premium: boolean;
  verificado: boolean;
};

export default function HomeBusinessCarousel({
  slides,
  title = "Negocios destacados",
  professional = false,
}: {
  slides: HomeBusinessSlide[];
  title?: string;
  professional?: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const interactingRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerRef = useRef<{id:number|null;startX:number;startScroll:number;dragged:boolean}>({
    id:null,startX:0,startScroll:0,dragged:false
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || slides.length < 2) return;

    let frame = 0;
    let previous = 0;
    let loopWidth = 0;
    const measure = () => {
      const first = viewport.querySelector<HTMLElement>("[data-business-group='first']");
      loopWidth = first ? first.getBoundingClientRect().width + 10 : 0;
      if (loopWidth > 0 && viewport.scrollLeft < 1) viewport.scrollLeft = loopWidth;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    const firstGroup = viewport.querySelector<HTMLElement>("[data-business-group='first']");
    if (firstGroup) observer.observe(firstGroup);

    const tick = (time:number) => {
      if (!previous) previous = time;
      const delta = Math.min(time-previous,32);
      previous = time;
      if (!pausedRef.current && !interactingRef.current && !pointerRef.current.id && loopWidth > 0) {
        viewport.scrollLeft += (professional ? 0.34 : 0.42) * (delta/16);
        if (viewport.scrollLeft >= loopWidth*2) viewport.scrollLeft -= loopWidth;
        if (viewport.scrollLeft < loopWidth*0.25) viewport.scrollLeft += loopWidth;
      }
      frame = requestAnimationFrame(tick);
    };
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [slides.length, professional]);

  if (!slides.length) return null;

  const pauseAfterUse = (ms=2200) => {
    interactingRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      interactingRef.current = false;
      resumeTimerRef.current = null;
    },ms);
  };

  const handlePointerDown = (event:React.PointerEvent<HTMLDivElement>) => {
    pausedRef.current = true;
    if (event.pointerType === "touch") {
      // Bloquea el autoplay durante todo el gesto táctil; el scroll lo gestiona
      // el navegador de forma nativa para que el dedo pueda ir en ambos sentidos.
      pointerRef.current.id = event.pointerId;
      interactingRef.current = true;
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      return;
    }
    if (event.pointerType === "mouse" && event.button === 0) {
      pointerRef.current = {
        id:event.pointerId,
        startX:event.clientX,
        startScroll:event.currentTarget.scrollLeft,
        dragged:false
      };
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event:React.PointerEvent<HTMLDivElement>) => {
    const drag=pointerRef.current;
    if (event.pointerType !== "mouse" || drag.id !== event.pointerId) return;
    const distance=event.clientX-drag.startX;
    if (Math.abs(distance)>3) drag.dragged=true;
    if (drag.dragged) event.currentTarget.scrollLeft=drag.startScroll-distance;
  };

  const handlePointerUp = (event:React.PointerEvent<HTMLDivElement>) => {
    if (pointerRef.current.id !== event.pointerId) return;
    pointerRef.current.id=null;
    pausedRef.current=false;
    pauseAfterUse(2200);
  };

  const renderCards = (clone=false) => slides.slice(0,8).map((item,index)=>(
    <article key={`${clone?"clone-":""}${item.id}`} className="ly-reference-business-card" aria-hidden={clone||undefined}>
      <Link
        href={item.categoriaSlug?`/${item.categoriaSlug}/${item.slug}`:"/buscar"}
        tabIndex={clone?-1:undefined}
        draggable={false}
        onClick={(event)=>{if(pointerRef.current.dragged){event.preventDefault();pointerRef.current.dragged=false;}}}
      >
        <div className="ly-reference-business-photo">
          <img src={item.foto} alt={clone?"":item.nombre} loading={index<3?"eager":"lazy"} draggable={false}/>
          {professional?<span className="ly-professional-badge"><Crown size={10}/> Profesional</span>:item.verificado?<span><BadgeCheck size={11}/> Verificado</span>:null}
        </div>
        <div className="ly-reference-business-info">
          <strong>{item.nombre}</strong>
          <small>{item.categoriaNombre} · Linares</small>
          {item.premium&&<em>{professional?"Plan Premium":"Destacado"}</em>}
        </div>
      </Link>
    </article>
  ));

  return (
    <section className={`ly-reference-featured ${professional?"ly-reference-professional":""}`} aria-label={title}>
      <div className="ly-reference-featured-heading">
        <h2>{professional&&<Crown size={17}/>} {title}</h2>
        <Link href="/buscar">Ver todos <ArrowUpRight size={14}/></Link>
      </div>
      <div
        ref={viewportRef}
        className="ly-reference-marquee ly-business-scroll"
        onPointerEnter={(event)=>{if(event.pointerType==="mouse")pausedRef.current=true;}}
        onPointerLeave={()=>{pausedRef.current=false;}}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={(event)=>{pausedRef.current=true;pauseAfterUse();if(Math.abs(event.deltaY)>Math.abs(event.deltaX)){event.preventDefault();event.currentTarget.scrollLeft+=event.deltaY;}}}
        onTouchStart={()=>{pausedRef.current=true;interactingRef.current=true;if(resumeTimerRef.current)clearTimeout(resumeTimerRef.current);}}
        onTouchMove={()=>{pausedRef.current=true;interactingRef.current=true;}}
        onTouchEnd={()=>{pauseAfterUse(2200);pausedRef.current=false;}}
        onTouchCancel={()=>{pauseAfterUse(2200);pausedRef.current=false;}}
      >
        <div className="ly-reference-marquee-track">
          <div className="ly-reference-marquee-group" data-business-group="first">{renderCards()}</div>
          {slides.length>1&&<div className="ly-reference-marquee-group" aria-hidden="true">{renderCards(true)}</div>}
          {slides.length>1&&<div className="ly-reference-marquee-group" aria-hidden="true">{renderCards(true)}</div>}
        </div>
      </div>
    </section>
  );
}
