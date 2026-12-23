"use client";
import Link from "next/link";
import { MapPin, Plus } from "lucide-react";
import SearchAutocomplete from "@/components/SearchAutocomplete";
interface HeroProps { totalNegocios?:number; abiertosAhora?:number; verificados?:number; }
export default function Hero({}:HeroProps){
 return <header className="ly-reference-header">
  <div className="ly-reference-top">
   <span className="ly-reference-location"><MapPin size={12}/> Linares, Maule <i/></span>
   <Link href="/publicar" className="ly-reference-publish"><Plus size={15}/> Registrar Pyme</Link>
  </div>
  <Link href="/" className="ly-reference-brand" aria-label="LinaresYa inicio">
   <span className="ly-reference-lion">♌</span><span><strong>Linares<span>Ya</span></strong><small>Conectando Linares</small></span>
  </Link>
  <div className="ly-reference-search"><SearchAutocomplete variant="hero"/></div>
  <nav className="ly-reference-shortcuts" aria-label="Accesos rápidos">
   <Link href="/buscar?abierto=1">Abierto ahora</Link><Link href="/buscar?q=cafeterias">Cafeterías</Link><Link href="/buscar?q=servicios">Servicios</Link><Link href="/buscar?q=reparaciones">Reparaciones</Link><Link href="/buscar?orden=recientes">Novedades</Link>
  </nav>
 </header>;
}