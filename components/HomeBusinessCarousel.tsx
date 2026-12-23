"use client";
import Link from "next/link";
import { BadgeCheck, MapPin, ArrowUpRight, Crown } from "lucide-react";
export type HomeBusinessSlide={id:string;nombre:string;slug:string;categoriaSlug:string;categoriaNombre:string;descripcion:string|null;foto:string;premium:boolean;verificado:boolean};
export default function HomeBusinessCarousel({slides,title="Negocios destacados",professional=false}:{slides:HomeBusinessSlide[];title?:string;professional?:boolean}){
 if(!slides.length)return null;
 return <section className={`ly-reference-featured ${professional?"ly-reference-professional":""}`} aria-label={title}>
  <div className="ly-reference-featured-heading"><h2>{professional&&<Crown size={17}/>} {title}</h2><Link href="/buscar">Ver todos <ArrowUpRight size={14}/></Link></div>
  <div className="ly-reference-business-row">{slides.slice(0,8).map(item=><article key={item.id} className="ly-reference-business-card">
   <Link href={item.categoriaSlug?`/${item.categoriaSlug}/${item.slug}`:"/buscar"}>
    <div className="ly-reference-business-photo"><img src={item.foto} alt={item.nombre} loading="lazy"/>{professional?<span className="ly-professional-badge"><Crown size={10}/> Profesional</span>:item.verificado&&<span><BadgeCheck size={11}/> Verificado</span>}</div>
    <div className="ly-reference-business-info"><strong>{item.nombre}</strong><small>{item.categoriaNombre} · Linares</small>{item.premium&&<em>{professional?"Plan Premium":"Destacado"}</em>}</div>
   </Link></article>)}</div>
 </section>;
}