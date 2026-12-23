"use client";
import Link from "next/link";
import { BadgeCheck, ArrowUpRight, Crown } from "lucide-react";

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
  if (!slides.length) return null;

  const visibleSlides = slides.slice(0, 8);
  const renderCard = (item: HomeBusinessSlide, index: number, clone = false) => (
    <article
      key={`${clone ? "clone-" : ""}${item.id}`}
      className="ly-reference-business-card"
      aria-hidden={clone ? true : undefined}
    >
      <Link
        href={item.categoriaSlug ? `/${item.categoriaSlug}/${item.slug}` : "/buscar"}
        tabIndex={clone ? -1 : undefined}
      >
        <div className="ly-reference-business-photo">
          <img src={item.foto} alt={clone ? "" : item.nombre} loading={index < 3 ? "eager" : "lazy"} />
          {professional ? (
            <span className="ly-professional-badge"><Crown size={10} /> Profesional</span>
          ) : item.verificado ? (
            <span><BadgeCheck size={11} /> Verificado</span>
          ) : null}
        </div>
        <div className="ly-reference-business-info">
          <strong>{item.nombre}</strong>
          <small>{item.categoriaNombre} · Linares</small>
          {item.premium && <em>{professional ? "Plan Premium" : "Destacado"}</em>}
        </div>
      </Link>
    </article>
  );

  return (
    <section className={`ly-reference-featured ${professional ? "ly-reference-professional" : ""}`} aria-label={title}>
      <div className="ly-reference-featured-heading">
        <h2>{professional && <Crown size={17} />} {title}</h2>
        <Link href="/buscar">Ver todos <ArrowUpRight size={14} /></Link>
      </div>
      <div className={`ly-reference-marquee ${visibleSlides.length === 1 ? "ly-reference-marquee-single" : ""}`}>
        <div className="ly-reference-marquee-track">
          <div className="ly-reference-marquee-group">
            {visibleSlides.map((item, index) => renderCard(item, index))}
          </div>
          {visibleSlides.length > 1 && (
            <div className="ly-reference-marquee-group" aria-hidden="true">
              {visibleSlides.map((item, index) => renderCard(item, index, true))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
