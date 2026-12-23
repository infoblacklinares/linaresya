"use client";

import Link from "next/link";
import { ArrowUpRight, Store } from "lucide-react";

export type HomeCategory = {
  id: number;
  nombre: string;
  slug: string;
  emoji: string;
};

const tones = ["gastronomia", "comercio", "servicios", "bienestar"];

export default function HomeCategories({ categories }: { categories: HomeCategory[] }) {
  if (!categories.length) return null;

  return (
    <section className="ly-categories-section" aria-label="Explora categorías y publica tu negocio">
      <div className="ly-section-heading">
        <div><span className="ly-section-kicker">EXPLORA LINARES</span><h2>Categorías para descubrir</h2></div>
        <Link href="/buscar" aria-label="Ver todas las categorías">Ver todas <ArrowUpRight size={15} /></Link>
      </div>
      <div className="ly-home-category-grid">
        {categories.slice(0, 4).map((category, index) => (
          <Link key={category.id} href={`/${category.slug}`} className={`ly-home-category-tile ly-home-category-${tones[index % tones.length]}`}>
            <span className="ly-home-category-symbol" aria-hidden="true">{category.emoji || "✦"}</span>
            <span className="ly-home-category-label">{category.nombre}</span>
            <ArrowUpRight size={15} className="ly-home-category-arrow" aria-hidden="true" />
          </Link>
        ))}
      </div>
      <div className="ly-home-register-banner">
        <div className="ly-home-register-orb" aria-hidden="true"><Store size={22} /></div>
        <div className="ly-home-register-copy">
          <span className="ly-home-register-eyebrow">PARA EMPRENDEDORES LOCALES</span>
          <h2>Tu negocio merece ser descubierto.</h2>
          <p>Publícalo gratis y conecta con nuevos clientes.</p>
        </div>
        <Link href="/publicar" className="ly-home-register-cta">Registrar mi negocio <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}
