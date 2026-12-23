"use client";

import Link from "next/link";
import { BadgeCheck, MapPin, ArrowRight, Star } from "lucide-react";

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
    <section className="ly-featured-section" aria-label="Negocios destacados">
      <div className="ly-section-heading">
        <div><span className="ly-section-kicker">SELECCIÓN LOCAL</span><h2>Negocios destacados</h2><p>Descubre lugares que vale la pena conocer.</p></div>
        <Link href="/buscar">Ver todos <ArrowRight size={15} /></Link>
      </div>
      <div className="ly-featured-grid">
        {slides.map((item) => (
          <article key={item.id} className="ly-featured-card">
            <Link href={item.categoriaSlug ? `/${item.categoriaSlug}/${item.slug}` : "/buscar"} className="ly-featured-link">
              <div className="ly-featured-photo">
                <img src={item.foto} alt={item.nombre} loading="lazy" />
                <div className="ly-featured-photo-shade" />
                {item.premium && <span className="ly-featured-premium">✦ Selección LinaresYa</span>}
                <span className="ly-featured-category">{item.categoriaNombre || "Negocio local"}</span>
              </div>
              <div className="ly-featured-content">
                <h3>{item.nombre}</h3>
                <p>{item.descripcion || "Conoce este negocio local y descubre lo que ofrece."}</p>
                <div className="ly-featured-meta">
                  {item.verificado && <span className="ly-featured-verified"><BadgeCheck size={13} /> Verificado</span>}
                  <span className="ly-featured-location"><MapPin size={12} /> Linares, Maule</span>
                  <span className="ly-featured-arrow"><ArrowRight size={16} /></span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
