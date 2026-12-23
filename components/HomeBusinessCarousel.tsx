"use client";
import Link from "next/link";
import { BadgeCheck, MapPin, ArrowUpRight } from "lucide-react";
export type HomeBusinessSlide={id:string;nombre:string;slug:string;categoriaSlug:string;categoriaNombre:string;descripcion:string|null;foto:string;premium:boolean;verificado:boolean};
export default function HomeBusinessCarousel({slides}:{slides:HomeBusinessSlide[]}){
 if(!slides.length)return null;
 return <section className="ly-reference-featured" aria-label="Negocios destacados">
  <div className="ly-reference-featured-heading"><h2>Negocios destacados</h2><Link href="/buscar">Ver todos <ArrowUpRight size={14}/></Link></div>
  <div className="ly-reference-business-row">{slides.slice(0,8).map(item=><article key={item.id} className="ly-reference-business-card">
   <Link href={item.categoriaSlug?`/${item.categoriaSlug}/${item.slug}`:"/buscar"}>
    <div className="ly-reference-business-photo"><img src={item.foto} alt={item.nombre} loading="lazy"/>{item.verificado&&<span><BadgeCheck size={11}/> Verificado</span>}</div>
    <div className="ly-reference-business-info"><strong>{item.nombre}</strong><small>{item.categoriaNombre} · Linares</small>{item.premium&&<em>Destacado</em>}</div>
   </Link></article>)}</div>
 </section>;
}