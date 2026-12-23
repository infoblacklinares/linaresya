"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
export type HomeCategory={id:number;nombre:string;slug:string;emoji:string};
export default function HomeCategories({categories}:{categories:HomeCategory[]}){
 if(!categories.length)return null;
 return <nav className="ly-category-nav" aria-label="Categorías"><div className="ly-category-scroller">
 {categories.slice(0,10).map((c,i)=><Link key={c.id} href={`/${c.slug}`} className={`ly-category-chip ly-category-tone-${i%5}`}><span>{c.emoji||"✦"}</span>{c.nombre}</Link>)}
 <Link href="/buscar" className="ly-category-all">Ver más <ArrowRight size={13}/></Link>
 </div></nav>;
}