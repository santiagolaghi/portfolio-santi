"use client";

import { useEffect, useRef, useState, lazy, Suspense, type CSSProperties } from "react";
import { Check, ChevronRight, Download, ExternalLink, Home, LayoutGrid, Menu, MessageCircle, Pencil, UserRound, X } from "lucide-react";
import { publicPortfolio, type PortfolioData, type Project } from "@/lib/portfolio";
import { androidContact, appGroups, projectContact } from "@/lib/catalog";
import HeroScene from "./HeroScene";
import ColorModeToggle from "./ColorModeToggle";
import Modal from "./Modal";
import { Github, Linkedin } from "./BrandIcons";

const Editor = lazy(() => import("./Editor"));
function ProjectCard({ app }: { app: Project }) {
  const icons: Record<string,string> = {tnt:"tnt.svg",finanzas:"finanzas.svg",historias:"historias.svg",trazo:"trazo.png",raiz:"raiz.svg",biblia:"biblia.svg"};
  const icon = icons[app.id];
  return <article className="project-card web-app-card" data-demo={app.demoType} style={{ "--app-color": app.color } as CSSProperties}>
    <div className="project-glow" aria-hidden="true" />
    <div className="web-app-mark">{icon&&<img className="app-icon" src={"/app-icons/"+icon} width="64" height="64" alt={"Icono de "+app.name} loading="lazy" decoding="async"/>}<span>{app.subtitle}</span></div>
    <div className="web-app-copy">
      <h3><a href={app.url} target="_blank" rel="noopener noreferrer">{app.name}</a></h3>
      <p>{app.description}</p>
      {app.problem&&<p className="app-origin"><strong>De dónde sale</strong>{app.problem}</p>}
      <ul className="web-app-features">{app.features.slice(0,3).map(feature => <li key={feature}><Check size={14}/>{feature}</li>)}</ul>
    </div>
    <div className="web-app-actions">
      <a className="button primary" href={app.url} target="_blank" rel="noopener noreferrer" aria-label={"Abrir " + app.name + " en la web"}>Abrir web<ExternalLink size={16}/></a>
      <a className="android-link" href={androidContact(app.name)} target="_blank" rel="noopener noreferrer" aria-label={"Pedir " + app.name + " para Android por WhatsApp"}><MessageCircle size={15}/>Pedir Android</a>
    </div>
  </article>;
}

function DetailModal({ kind, data, onClose }: {kind:"about"|"contact";data:PortfolioData;onClose:()=>void}) {
  const p=data.profile, about=kind==="about", title=about?"Sobre mí":p.contactTitle;
  return <Modal open label={title} onClose={onClose} className="detail-modal"><div className="detail-panel">
    <header><span>{about?<UserRound size={20}/>:<MessageCircle size={20}/>} {title}</span><button className="icon-button" onClick={onClose} aria-label="Cerrar"><X size={20}/></button></header>
    <div className="detail-body">{about?<><h2>{p.aboutTitle}</h2><p className="detail-lead">{p.bio}</p><p>{p.aboutDetail}</p><div className="interest-tags">{p.interests.map(interest=><span key={interest}>{interest}</span>)}</div></>:<>
      <p className="detail-lead">{p.contactText}</p>
      <div className="contact-actions"><a className="button primary" href={projectContact} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>WhatsApp · 11 2503-3014</a>
        {p.email&&<a className="button secondary" href={"mailto:"+p.email}>Correo</a>}
        {p.linkedin&&<a className="button secondary" href={p.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16}/>LinkedIn</a>}
        {p.github&&<a className="button secondary" href={p.github} target="_blank" rel="noopener noreferrer"><Github size={16}/>GitHub</a>}
      </div></>}
      {p.cvUrl&&<a className="button secondary" href={p.cvUrl} target="_blank" rel="noopener noreferrer"><Download size={16}/>Mi CV</a>}
    </div>
  </div></Modal>;
}

export default function Portfolio({initialData,canEdit}:{initialData:PortfolioData;canEdit:boolean}) {
  const [published,setPublished]=useState(initialData),[preview,setPreview]=useState<PortfolioData|null>(null);
  const [editor,setEditor]=useState(false),[detail,setDetail]=useState<"about"|"contact"|null>(null),[menu,setMenu]=useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  const data=publicPortfolio(preview??published),p=data.profile;
  const apps=[...data.projects].sort((a,b)=>Number(b.featured)-Number(a.featured));
  const groups=[...appGroups,...new Set(apps.map(app=>app.category).filter(category=>!appGroups.includes(category as typeof appGroups[number])))];
  useEffect(()=>{if(canEdit&&new URLSearchParams(window.location.search).has("editar"))setEditor(true);},[canEdit]);
  useEffect(()=>{
    if(!menu)return;
    const escape=(event:KeyboardEvent)=>{if(event.key==="Escape"){setMenu(false);menuButton.current?.focus();}};
    window.addEventListener("keydown",escape);return()=>window.removeEventListener("keydown",escape);
  },[menu]);
  const openDetail=(kind:"about"|"contact")=>{setDetail(kind);setMenu(false);};
  return <div className={"portfolio "+(preview?"is-draft-preview":"")} data-theme={data.theme}>
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    {preview&&<div className="draft-preview-bar"><span>Vista previa del borrador</span><button onClick={()=>setPreview(null)}>Volver al editor</button></div>}
    <main id="contenido"><div className="showcase">
      <header className="site-header">
        <a href="#inicio" className="brand" aria-label={"Portfolio de "+p.name+", inicio"}><span>Portfolio</span><i/></a>
        <button ref={menuButton} className="icon-button menu-toggle" aria-expanded={menu} aria-controls="portfolio-nav" aria-label={menu?"Cerrar menú":"Abrir menú"} onClick={()=>setMenu(value=>!value)}>{menu?<X size={23}/>:<Menu size={23}/>}</button>
        <nav id="portfolio-nav" className={"site-nav "+(menu?"menu-open":"")} aria-label="Navegación principal">
          <a href="#inicio" onClick={()=>setMenu(false)}><Home size={18}/><span>Inicio</span></a>
          <a href="#proyectos" onClick={()=>setMenu(false)}><LayoutGrid size={18}/><span>Apps</span></a>
          {data.sections.about&&<button onClick={()=>openDetail("about")}><UserRound size={18}/><span>Sobre mí</span></button>}
          <button onClick={()=>openDetail("contact")}><MessageCircle size={18}/><span>Contacto</span></button>
        </nav>
        <div className="sidebar-scenery" aria-hidden="true"/>
        <p className="sidebar-quote">Mis apps.<br/>En la web<br/>y en Android.<i/></p>
        <div className="sidebar-bottom"><p>{p.name}<br/>{p.location}</p>{canEdit&&!preview&&<button className="editor-trigger icon-button" onClick={()=>setEditor(true)} aria-label="Editar portfolio"><Pencil size={16}/></button>}</div>
        <ColorModeToggle className="header-color-mode"/>
      </header>
      <div className="display-column">
        <section className="hero" id="inicio">
          <div className="hero-copy"><span className="eyebrow hero-role">{p.role}</span><h1>{p.headline} <span>{p.headlineAccent}</span></h1><p>{p.intro}</p>
            <div className="hero-buttons"><a className="button primary" href="#proyectos">Probar mis apps</a><a className="button secondary" href={projectContact} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Hablemos</a></div>
          </div><HeroScene profile={p}/>
        </section>
        <section className="projects-section" id="proyectos" aria-labelledby="apps-title">
          <div className="projects-heading"><h2 id="apps-title"><LayoutGrid size={23}/>{data.sections.projectsTitle}</h2></div>
          <p className="apps-intro">{data.sections.projectsIntro}</p>
          {groups.map((group,index)=>{
            const items=apps.filter(app=>app.category===group);if(!items.length)return null;
            return <section className="app-group" key={group} aria-labelledby={"group-"+index}>
              <header className="app-group-heading"><h3 id={"group-"+index}>{group}</h3><span>{items.length} {items.length===1?"app":"apps"}</span></header>
              <div className="project-grid">{items.map(app=><ProjectCard key={app.id} app={app}/>)}</div>
            </section>;
          })}
          <aside className="android-contact" aria-labelledby="android-title"><MessageCircle size={27}/><div><h3 id="android-title">¿La querés para Android?</h3><p>Escribime al <a href={androidContact()} target="_blank" rel="noopener noreferrer">11 2503-3014</a> y te paso la versión para tu celular.</p></div><a className="button secondary" href={androidContact()} target="_blank" rel="noopener noreferrer">Pedir por WhatsApp</a></aside>
        </section>
      </div>
    </div>
    {data.sections.about&&<section className="overview-grid simple-about" aria-label="Sobre mí"><article className="overview-panel overview-about" id="sobre-mi"><header><h2><UserRound size={23}/>Sobre mí</h2><button className="icon-button" aria-label="Más sobre mí" onClick={()=>openDetail("about")}><ChevronRight size={16}/></button></header><p>{p.bio}</p><p>{p.aboutDetail}</p><a className="button secondary about-contact" href={projectContact} target="_blank" rel="noopener noreferrer">Conversar sobre un proyecto</a></article></section>}
    </main>
    <footer className="site-footer"><span>{p.footer}</span><div><span>© {new Date().getFullYear()} {p.name}</span><button onClick={()=>openDetail("contact")}>Contacto</button>{canEdit?<button onClick={()=>setEditor(true)}>Editar portfolio<Pencil size={12}/></button>:null}</div></footer>
    {detail&&<DetailModal kind={detail} data={data} onClose={()=>setDetail(null)}/>}
    {editor&&<Suspense fallback={<div className="opening-editor" role="status">Abriendo tu editor…</div>}><Editor open={!preview} initialTab="projects" onClose={()=>setEditor(false)} onPreview={draft=>{setDetail(null);setPreview(draft);window.scrollTo({top:0});}} onPublished={next=>setPublished(publicPortfolio(next))}/></Suspense>}
  </div>;
}

