"use client";

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

export type HomeCategory = {
  id: number;
  nombre: string;
  slug: string;
  emoji: string;
};

export default function HomeCategories({ categories }: { categories: HomeCategory[] }) {
  if (!categories.length) return null;

  return (
    <section className="ly-categories-section" aria-label="Explora categorías">
      <div className="ly-section-heading">
        <div>
          <span className="ly-section-kicker">DESCUBRE LO LOCAL</span>
          <h2>Explora Linares</h2>
        </div>
        <Link href="/buscar" aria-label="Ver todas las categorías">Ver todas <ArrowUpRight size={14} /></Link>
      </div>
      <div className="ly-home-category-grid">
        {categories.slice(0, 8).map((category, index) => (
          <Link key={category.id} href={`/${category.slug}`} className={`ly-home-category-tile ly-home-category-${index % 4}`}>
            <span className="ly-home-category-symbol" aria-hidden="true">{category.emoji || "✦"}</span>
            <span className="ly-home-category-label">{category.nombre}</span>
            <ArrowUpRight size={12} className="ly-home-category-arrow" aria-hidden="true" />
          </Link>
        ))}
        <Link href="/publicar" className="ly-home-category-publish">
          <span><Plus size={15} /></span> Publica tu negocio
        </Link>
      </div>
    </section>
  );
}
