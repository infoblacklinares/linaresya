"use client";

import Link from "next/link";
import { BadgeCheck, MapPin, ArrowUpRight } from "lucide-react";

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

export default function HomeBusinessCarousel({ slides }: { slides: HomeBusinessSlide[] }) {
  if (!slides.length) return null;

  return (
    <section className="ly-featured-section" aria-label="Negocios para descubrir">
      <div className="ly-section-heading">
        <div>
          <span className="ly-section-kicker">SELECCIÓN LOCAL</span>
          <h2>Para descubrir hoy</h2>
          <p>Negocios reales de Linares, cerca de ti.</p>
        </div>
        <Link href="/buscar">Ver todos <ArrowUpRight size={14} /></Link>
      </div>
      <div className="ly-featured-grid">
        {slides.slice(0, 6).map((item, index) => (
          <article key={item.id} className={`ly-featured-card ${index === 0 ? "ly-featured-card-main" : ""}`}>
            <Link href={item.categoriaSlug ? `/${item.categoriaSlug}/${item.slug}` : "/buscar"} className="ly-featured-link">
              <div className="ly-featured-photo">
                <img src={item.foto} alt={item.nombre} loading={index < 2 ? "eager" : "lazy"} />
                <div className="ly-featured-photo-shade" />
                {item.premium && <span className="ly-featured-premium">✦ Destacado</span>}
                <span className="ly-featured-category">{item.categoriaNombre || "Negocio local"}</span>
                <span className="ly-featured-open-label">LINARES · MAULE</span>
              </div>
              <div className="ly-featured-content">
                <h3>{item.nombre}</h3>
                <p>{item.descripcion || "Conoce este negocio local y descubre lo que ofrece."}</p>
                <div className="ly-featured-meta">
                  {item.verificado && <span className="ly-featured-verified"><BadgeCheck size={12} /> Verificado</span>}
                  <span className="ly-featured-location"><MapPin size={11} /> Linares</span>
                  <span className="ly-featured-arrow"><ArrowUpRight size={14} /></span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
