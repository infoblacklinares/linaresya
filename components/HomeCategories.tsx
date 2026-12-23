"use client";

import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";

export type HomeCategory = {
  id: number;
  nombre: string;
  slug: string;
  emoji: string;
};

const tones = ["gastronomia", "servicios", "comercio", "bienestar"];

export default function HomeCategories({ categories }: { categories: HomeCategory[] }) {
  if (!categories.length) return null;

  return (
    <section className="ly-categories-section" aria-label="Explora categorías y publica tu negocio">
      <div className="ly-home-category-grid">
        {categories.slice(0, 4).map((category, index) => (
          <Link key={category.id} href={`/${category.slug}`} className={`ly-home-category-tile ly-home-category-${tones[index % tones.length]}`}>
            <span className="ly-home-category-symbol" aria-hidden="true">{category.emoji || "🏪"}</span>
            <span className="ly-home-category-label">{category.nombre}</span>
            <ArrowRight size={15} className="ly-home-category-arrow" aria-hidden="true" />
          </Link>
        ))}
      </div>
      <Link href="/buscar" className="ly-home-all-categories">Explorar todas las categorías <ArrowRight size={14} /></Link>

      <div className="ly-home-register-banner">
        <div className="ly-home-register-copy">
          <span className="ly-home-register-eyebrow"><Store size={14} /> Para negocios de Linares</span>
          <h2>¡Haz crecer tu negocio en Linares!</h2>
          <p>Publícalo gratis y conecta con nuevos clientes.</p>
        </div>
        <Link href="/publicar" className="ly-home-register-cta">Registrar mi negocio <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
