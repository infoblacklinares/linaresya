"use client";

import Script from "next/script";
import Link from "next/link";
import { useActionState, useState } from "react";
import LinkDueno from "@/components/LinkDueno";
import { publicarNegocio, type PublicarState } from "./actions";
import PhotoUpload from "./PhotoUpload";
import { normalizarInstagram } from "@/lib/instagram";
import { normalizarSitioWeb, normalizarTelefono, normalizarWhatsApp } from "@/lib/contacto";

type Categoria = { id:number; nombre:string; slug:string; emoji:string };
const INITIAL:PublicarState={ok:false};
const STEPS=["Tu negocio","Contacto","Ubicación","Detalles"];

export default function PublishForm({categorias,esAdmin=false,origen="formulario"}:{
 categorias:Categoria[]; esAdmin?:boolean; origen?:"popup"|"formulario";
}){
 const [state,formAction,isPending]=useActionState(publicarNegocio,INITIAL);
 const [step,setStep]=useState(0);
 const [nombre,setNombre]=useState("");
 const [categoria,setCategoria]=useState("");
 const [whatsapp,setWhatsapp]=useState("");
 const [telefono,setTelefono]=useState("");
 const [email,setEmail]=useState("");
 const [direccion,setDireccion]=useState("");
 const [aDomicilio,setADomicilio]=useState(false);
 const [zona,setZona]=useState("");
 const [descripcion,setDescripcion]=useState("");
 const [tipo,setTipo]=useState<"negocio"|"independiente">("negocio");
 const [sitio,setSitio]=useState("");
 const [instagram,setInstagram]=useState("");
 const [disponibilidad,setDisponibilidad]=useState("");
 const [acepta,setAcepta]=useState(false);
 const [localError,setLocalError]=useState("");
 const siteKey=esAdmin?undefined:process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
 const serverErrors=state.fieldErrors??{};
 const next=()=>{
  setLocalError("");
  if(step===0){
   if(nombre.trim().length<3){setLocalError("Escribe el nombre de tu negocio (mínimo 3 caracteres).");return;}
   if(!categoria){setLocalError("Selecciona la categoría de tu negocio.");return;}
  }
  if(step===1){
   if(!whatsapp.trim()){setLocalError("Ingresa un número de WhatsApp para que los clientes puedan contactarte.");return;}const wa=normalizarWhatsApp(whatsapp);if(wa.ok===false){setLocalError(wa.error);return;}
   if(telefono.trim()){const tel=normalizarTelefono(telefono);if(tel.ok===false){setLocalError(tel.error);return;}}
   if(email.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setLocalError("Revisa el correo electrónico.");return;}
  }
  if(step===2&&!direccion.trim()&&!aDomicilio){setLocalError("Indica una dirección o activa la opción de atención a domicilio.");return;}
  if(step===2&&direccion.trim().length>180){setLocalError("La dirección es demasiado larga.");return;}
  if(step===3){const web=normalizarSitioWeb(sitio);if(web.ok===false){setLocalError(web.error);return;}const ig=normalizarInstagram(instagram);if(ig.ok===false){setLocalError(ig.error);return;}}
  setStep(s=>Math.min(3,s+1));
 };
 const back=()=>{setLocalError("");setStep(s=>Math.max(0,s-1));};

 if(state.ok)return <section className="ly-reg-card ly-reg-success">
  <div className="ly-reg-success-icon">✓</div><h2>{esAdmin?"Negocio creado":"¡Solicitud enviada!"}</h2>
  <p>{esAdmin?"El negocio quedó activo y ya aparece en LinaresYa.":"Recibimos los datos de tu negocio. Revisaremos la solicitud y te avisaremos cuando esté publicada."}</p>
  {state.editarUrl&&<LinkDueno url={state.editarUrl}/>}
  <Link href={esAdmin?"/admin":"/"} className="ly-reg-primary">Volver al inicio</Link>
 </section>;

 return <form action={formAction} className="ly-reg-card">
  <input type="hidden" name="origen" value={origen}/>
  <input type="hidden" name="tipo" value={tipo}/>
  <div className="ly-reg-topline">
   <Link href="/" className="ly-reg-back">← <span>Volver</span></Link>
   <Link href="/" className="ly-reg-exit">ⓘ <span>Guardar y salir</span></Link>
  </div>
  <div className="ly-reg-brand"><strong>Linares<span>Ya</span></strong><small>Conectando Linares</small></div>
  <ol className="ly-reg-steps" aria-label="Pasos del registro">
   {STEPS.map((label,i)=><li key={label} className={i===step?"active":i<step?"done":""}>
    <span>{i<step?"✓":i+1}</span><small>{i+1}. {label}</small>
   </li>)}
  </ol>
  <div className="ly-reg-progress-row"><strong>PASO {step+1} DE 4 · {["DATOS BÁSICOS","CONTACTO","UBICACIÓN","DETALLES FINALES"][step]}</strong><span>{(step+1)*25}%</span></div>
  <div className="ly-reg-progress"><span style={{width:`${(step+1)*25}%`}}/></div>
  <div className="ly-reg-heading">
   <h1>{["Registra tu negocio gratis","¿Cómo pueden contactarte?","¿Dónde te encuentran?","Últimos detalles"][step]}</h1>
   <p>{["Únete a la red local de Linares. Tu negocio podrá ser encontrado por vecinos de la ciudad.","Agrega al menos una forma de contacto para que tus futuros clientes puedan comunicarse.","Indica dónde atiendes. Si trabajas a domicilio, también puedes señalarlo.","Estos datos son opcionales. Puedes completar o modificar tu ficha más adelante."][step]}</p>
  </div>
  <div className="ly-reg-perks"><span>✓ Registro gratuito</span><i/> <span>Sin tarjeta</span><i/> <span>Revisión antes de publicar</span></div>
  {state.error&&<div className="ly-reg-error" role="alert">{state.error}</div>}
  {localError&&<div className="ly-reg-error" role="alert">{localError}</div>}

  <div className="ly-reg-panel" style={{display:step===0?"block":"none"}}>
   <label className="ly-reg-field"><span>¿Cómo se llama tu negocio? <b>*</b></span><input name="nombre" required minLength={3} maxLength={80} placeholder="Ej: Mileto Topografía" value={nombre} onChange={e=>setNombre(e.target.value)}/>{serverErrors.nombre&&<small>{serverErrors.nombre}</small>}</label>
   <label className="ly-reg-field"><span>¿A qué se dedica? (Categoría) <b>*</b></span><select name="categoria_id" required value={categoria} onChange={e=>setCategoria(e.target.value)}><option value="">Selecciona una categoría</option>{categorias.map(c=><option key={c.id} value={c.id}>{c.emoji} {c.nombre}</option>)}</select>{serverErrors.categoria_id&&<small>{serverErrors.categoria_id}</small>}<em>Ayuda a que los vecinos te encuentren al buscar.</em></label>
   <label className="ly-reg-field"><span>Describe brevemente tu negocio <small>(Opcional)</small></span><textarea name="descripcion" rows={3} maxLength={500} placeholder="Servicios de topografía, productos que ofreces, especialidades..." value={descripcion} onChange={e=>setDescripcion(e.target.value)}/></label>
   <div className="ly-reg-field"><span>Foto o logotipo <small>(Opcional)</small></span><PhotoUpload name="foto_portada" label="" hint="Una foto ayuda a que más personas reconozcan tu negocio."/></div>
   <div className="ly-reg-field"><span>¿Qué tipo de actividad realizas?</span><div className="ly-reg-choice">
    <button type="button" className={tipo==="negocio"?"selected":""} onClick={()=>setTipo("negocio")}>Negocio o local</button>
    <button type="button" className={tipo==="independiente"?"selected":""} onClick={()=>setTipo("independiente")}>Profesional independiente</button>
   </div></div>
  </div>

  <div className="ly-reg-panel" style={{display:step===1?"block":"none"}}>
   <label className="ly-reg-field"><span>¿Cuál es tu WhatsApp? <b>*</b></span><input name="whatsapp" type="tel" inputMode="tel" placeholder="+56 9 1234 5678" value={whatsapp} onChange={e=>setWhatsapp(e.target.value)}/><em>Es la forma más rápida para que los clientes te contacten.</em>{serverErrors.whatsapp&&<small>{serverErrors.whatsapp}</small>}</label>
   <label className="ly-reg-field"><span>Teléfono alternativo <small>(Opcional)</small></span><input name="telefono" type="tel" inputMode="tel" placeholder="+56 73 2 123456" value={telefono} onChange={e=>setTelefono(e.target.value)}/>{serverErrors.telefono&&<small>{serverErrors.telefono}</small>}</label>
   <label className="ly-reg-field"><span>Correo electrónico <small>(Opcional)</small></span><input name="email" type="email" autoComplete="email" placeholder="tunegocio@correo.cl" value={email} onChange={e=>setEmail(e.target.value)}/>{serverErrors.email&&<small>{serverErrors.email}</small>}<em>Lo usaremos para enviarte novedades sobre tu solicitud.</em></label>
  </div>

  <div className="ly-reg-panel" style={{display:step===2?"block":"none"}}>
   <label className="ly-reg-field"><span>¿Dónde te ubican?</span><input name="direccion" autoComplete="street-address" placeholder="Ej: Independencia 123, Linares" value={direccion} onChange={e=>setDireccion(e.target.value)}/><em>Si no tienes local abierto al público, puedes dejarlo vacío.</em></label>
   <label className="ly-reg-toggle"><input type="checkbox" name="a_domicilio" checked={aDomicilio} onChange={e=>setADomicilio(e.target.checked)}/><span><strong>Trabajo a domicilio</strong><small>Atiendo en la dirección del cliente o por sectores.</small></span></label>
   {aDomicilio&&<label className="ly-reg-field"><span>¿Qué sectores cubres? <small>(Opcional)</small></span><input name="zona_cobertura" placeholder="Ej: Linares y alrededores" value={zona} onChange={e=>setZona(e.target.value)}/></label>}
  </div>

  <div className="ly-reg-panel" style={{display:step===3?"block":"none"}}>
   <label className="ly-reg-field"><span>Sitio web <small>(Opcional)</small></span><input name="sitio_web" inputMode="url" placeholder="www.tunegocio.cl" value={sitio} onChange={e=>setSitio(e.target.value)}/>{serverErrors.sitio_web&&<small>{serverErrors.sitio_web}</small>}</label>
   <label className="ly-reg-field"><span>Instagram <small>(Opcional)</small></span><input name="instagram" autoCapitalize="none" placeholder="@tunegocio" value={instagram} onChange={e=>setInstagram(e.target.value)}/>{serverErrors.instagram&&<small>{serverErrors.instagram}</small>}</label>
   <label className="ly-reg-field"><span>Información adicional <small>(Opcional)</small></span><input name="disponibilidad" placeholder="Ej: Atención con cita previa" value={disponibilidad} onChange={e=>setDisponibilidad(e.target.value)}/></label>
   <div className="ly-reg-summary"><strong>Resumen de tu registro</strong><p><b>Negocio:</b> {nombre||"—"}</p><p><b>Categoría:</b> {categorias.find(c=>String(c.id)===categoria)?.nombre||"—"}</p><p><b>WhatsApp:</b> {whatsapp||"No indicado"}</p><p><b>Ubicación:</b> {direccion|| (aDomicilio?"Atención a domicilio":"Por definir")}</p></div>
   {!esAdmin&&<label className="ly-reg-privacy"><input type="checkbox" name="acepta_privacidad" checked={acepta} onChange={e=>setAcepta(e.target.checked)}/><span>Acepto la <Link href="/privacidad" target="_blank">Política de Privacidad</Link> y autorizo que los datos del negocio se muestren en LinaresYa.</span></label>}
  </div>

  {step===3&&siteKey&&<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" async defer/><div className="cf-turnstile ly-reg-captcha" data-sitekey={siteKey} data-theme="light"/></>}
  <div className="ly-reg-actions">
   {step>0&&<button type="button" className="ly-reg-secondary" onClick={back}>← Volver</button>}
   {step<3?<button type="button" className="ly-reg-primary" onClick={next}>Continuar al paso {step+2}: {STEPS[step+1]} <span>→</span></button>:
    <button type="submit" disabled={isPending||(!esAdmin&&!acepta)} className="ly-reg-primary">{isPending?"Enviando solicitud…":esAdmin?"Crear negocio":"Enviar mi registro gratis"} <span>→</span></button>}
  </div>
  <p className="ly-reg-footer">🔒 Tus datos están protegidos · Puedes editarlos más tarde</p>
 </form>;
}
