"use client";

import Link from "next/link";
import { MapPin, Plus } from "lucide-react";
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
  { label: "Novedades", href: "/buscar?orden=nuevos" },
];

export default function Hero({ totalNegocios = 0 }: HeroProps) {
  return (
    <header className="ly-home-header">
      <div className="ly-home-header-inner">
        <div className="ly-home-location">
          <MapPin size={13} aria-hidden="true" />
          <span>Linares, Maule</span>
          <span aria-hidden="true" className="ly-location-pin">●</span>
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

        <div className="ly-home-search">
          <SearchAutocomplete variant="hero" />
        </div>

        <nav className="ly-home-quick-links" aria-label="Búsquedas rápidas">
          {accesos.map((item) => (
            <Link key={item.label} href={item.href}>{item.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
