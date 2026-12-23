"use client";
import Link from "next/link";
import { BadgeCheck, MapPin, ArrowUpRight } from "lucide-react";
export type HomeBusinessSlide={id:string;nombre:string;slug:string;categoriaSlug:string;categoriaNombre:string;descripcion:string|null;foto:string;premium:boolean;verificado:boolean};
export default function HomeBusinessCarousel({slides}:{slides:HomeBusinessSlide[]}){
 if(!slides.length)return null;
 return <section className="ly-for-you" aria-label="Negocios recomendados">
  <div className="ly-feed-heading"><div><span className="ly-section-kicker">SELECCIÓN LOCAL</span><h2>Para descubrir</h2><p>Personas y negocios que hacen grande a Linares.</p></div><Link href="/buscar">Ver todos <ArrowUpRight size={14}/></Link></div>
  <div className="ly-feed-grid">{slides.slice(0,6).map((item,i)=><article key={item.id} className={`ly-feed-card ${i===0?"ly-feed-card-featured":""}`}>
   <Link href={item.categoriaSlug?`/${item.categoriaSlug}/${item.slug}`:"/buscar"} className="ly-feed-card-link">
    <div className="ly-feed-image"><img src={item.foto} alt={item.nombre} loading={i<2?"eager":"lazy"}/><span className="ly-feed-image-shade"/>{item.premium&&<span className="ly-feed-badge">✦ Destacado</span>}<span className="ly-feed-category">{item.categoriaNombre}</span></div>
    <div className="ly-feed-info"><h3>{item.nombre}</h3><p>{item.descripcion||"Conoce este negocio local y lo que tiene para ofrecer."}</p><div className="ly-feed-meta">{item.verificado&&<span className="ly-feed-verified"><BadgeCheck size={12}/> Verificado</span>}<span><MapPin size={11}/> Linares, Maule</span><i><ArrowUpRight size={14}/></i></div></div>
   </Link></article>)}</div>
 </section>;
}