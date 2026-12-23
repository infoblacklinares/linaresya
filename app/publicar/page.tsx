import Link from "next/link";
import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import PublishForm from "./PublishForm";

const SITE_URL=process.env.NEXT_PUBLIC_SITE_URL||"https://linaresya.cl";
export const metadata:Metadata={
 title:"Registra tu negocio gratis en Linares | LinaresYa",
 description:"Registra tu negocio, oficio o servicio en LinaresYa gratis y conecta con clientes de Linares.",
 alternates:{canonical:`${SITE_URL}/publicar`},
 openGraph:{title:"Registra tu negocio gratis en Linares | LinaresYa",description:"Conecta tu negocio con nuevos clientes de Linares.",url:`${SITE_URL}/publicar`,type:"website"},
};
type Categoria={id:number;nombre:string;slug:string;emoji:string};
export default async function PublicarPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const sp=await searchParams;
 const origen=sp.origen==="popup"?"popup":"formulario";
 const {data,error}=await supabase.from("categorias").select("id,nombre,slug,emoji").eq("activa",true).order("orden");
 return <main className="ly-registration-page">
  <header className="ly-registration-header">
   <Link href="/" className="ly-reg-brand" aria-label="LinaresYa inicio"><span className="ly-reg-brand-mark">L</span><span><strong>Linares<span>Ya</span></strong><small>Conectando Linares</small></span></Link>
   <Link href="/" className="ly-reg-header-back">← Volver al directorio</Link>
  </header>
  <div className="ly-registration-wrap">
   {error&&<div className="ly-reg-error">No pudimos cargar las categorías. Recarga la página para intentarlo nuevamente.</div>}
   <PublishForm categorias={(data??[]) as Categoria[]} origen={origen}/>
  </div>
 </main>;
}
