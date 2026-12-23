"use client";
import Link from "next/link";
import { MapPin, Plus, Bell } from "lucide-react";
import SearchAutocomplete from "@/components/SearchAutocomplete";
interface HeroProps { totalNegocios?:number; abiertosAhora?:number; verificados?:number; }
export default function Hero({}:HeroProps){
 return <header className="ly-app-header">
  <div className="ly-app-topbar">
   <Link href="/" className="ly-brand" aria-label="LinaresYa inicio"><span className="ly-brand-word">Linares<span>Ya</span></span><span className="ly-brand-caption">LO LOCAL, MÁS CERCA</span></Link>
   <div className="ly-app-actions"><span className="ly-city-pill"><MapPin size={12}/> Linares, Maule <i/></span><button className="ly-notification" type="button" aria-label="Notificaciones"><Bell size={17}/><i/></button><Link href="/publicar" className="ly-register-button"><Plus size={15}/><span>Publicar</span></Link></div>
  </div>
  <div className="ly-app-intro"><span className="ly-overline">DESCUBRE LO QUE PASA CERCA DE TI</span><h1>Tu Linares.<br/><span>Todo en un lugar.</span></h1><p>Encuentra negocios, servicios y experiencias de tu ciudad.</p></div>
  <div className="ly-search-wrap"><SearchAutocomplete variant="hero"/></div>
 </header>;
}