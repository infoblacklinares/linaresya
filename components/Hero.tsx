"use client";

import Link from "next/link";
import { MapPin, Plus, Bell, ArrowUpRight } from "lucide-react";
import SearchAutocomplete from "@/components/SearchAutocomplete";

interface HeroProps {
  totalNegocios?: number;
  abiertosAhora?: number;
  verificados?: number;
}

const accesos = [
  { label: "Abierto ahora", href: "/buscar?abierto=1" },
  { label: "Cafeterías", href: "/buscar?q=cafeteria" },
  { label: "Servicios", href: "/buscar?q=servicios" },
  { label: "Reparaciones", href: "/buscar?q=reparaciones" },
];

export default function Hero({}: HeroProps) {
  return (
    <header className="ly-home-header">
      <div className="ly-home-header-inner">
        <div className="ly-home-topline">
          <span className="ly-home-location"><MapPin size={14} /> Linares, Maule <span className="ly-location-dot" /></span>
          <button className="ly-home-icon-button" type="button" aria-label="Notificaciones"><Bell size={17} /><i /></button>
        </div>

        <div className="ly-home-brand-row">
          <Link href="/" className="ly-home-brand" aria-label="LinaresYa, inicio">
            <span className="ly-home-brand-name">Linares<span>Ya</span></span>
            <span className="ly-home-brand-tagline">Conectando Linares</span>
          </Link>
          <Link href="/publicar" className="ly-home-register">
            <Plus size={16} strokeWidth={2.5} />
            <span>Registrar Pyme</span>
          </Link>
        </div>

        <div className="ly-home-intro">
          <span className="ly-home-eyebrow">TU CIUDAD, MÁS CERCA</span>
          <h1>Descubre <span>Linares</span></h1>
          <p>Negocios, servicios y experiencias locales en un solo lugar.</p>
        </div>

        <div className="ly-home-search">
          <SearchAutocomplete variant="hero" />
        </div>

        <nav className="ly-home-quick-links" aria-label="Búsquedas rápidas">
          {accesos.map((item) => <Link key={item.label} href={item.href}>{item.label}<ArrowUpRight size={12} /></Link>)}
        </nav>
      </div>
    </header>
  );
}
