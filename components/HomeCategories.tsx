"use client";
import Link from "next/link";
import { ArrowRight, Utensils, Wrench, ShoppingBag, Sprout, HeartPulse, Sparkles, BriefcaseBusiness, GraduationCap } from "lucide-react";
export type HomeCategory={id:number;nombre:string;slug:string;emoji:string};
const icons=[Utensils,Wrench,ShoppingBag,Sprout,HeartPulse,Sparkles,BriefcaseBusiness,GraduationCap];
export default function HomeCategories({categories}:{categories:HomeCategory[]}){
 if(!categories.length)return null;
 return <section className="ly-reference-categories" aria-label="Categorías de Linares">
  <div className="ly-reference-category-grid">{categories.slice(0,4).map((c,i)=>{const Icon=icons[i%icons.length];return <Link key={c.id} href={`/${c.slug}`} className={`ly-reference-category ly-reference-cat-${i%4}`}><span className="ly-reference-category-icon"><Icon size={22}/></span><strong>{c.nombre}</strong><span className="ly-reference-category-art" aria-hidden="true">{c.emoji||"✦"}</span></Link>})}</div>
  <Link href="/publicar" className="ly-reference-business-cta"><strong>¡Haz crecer tu negocio en Linares!</strong><span>Publícalo gratis y conecta con nuevos clientes.</span><em>Registrar mi negocio <ArrowRight size={15}/></em></Link>
 </section>;
}