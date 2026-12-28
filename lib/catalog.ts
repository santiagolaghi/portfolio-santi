import type { PortfolioData, Project } from "./portfolio";

export const catalogVersion = 2;
export const androidPhone = "1125033014";
export const whatsappNumber = "5491125033014";
export const appGroups = ["Apps para el día a día", "Apps bíblicas"] as const;
export function androidContact(app?: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(app ? `Hola Santi, quiero la versión Android de ${app}.` : "Hola Santi, quiero consultar por una app para Android.")}`;
}

const base = { url:"",repoUrl:"",embedUrl:"",coverUrl:"",gallery:[],stack:[],visible:true,featured:false,previewMode:"none" as const,realApp:"" as const,problem:"",solution:"",contribution:"" };
const biblical = appGroups[1];
const catalog: Project[] = [
  {...base,id:"tnt",name:"TNT",subtitle:"Organización de la comunidad",category:appGroups[0],status:"Publicado",description:"Actividades, equipos, asistencia y organización de nuestra comunidad.",features:["Equipos","Actividades","Asistencia"],color:"#7756df",demoType:"tnt",featured:true,url:"https://trastornadores.vercel.app"},
  {...base,id:"finanzas",name:"Finanzas Pro",subtitle:"Finanzas personales",category:appGroups[0],status:"Publicado",description:"Organizá ingresos, gastos, tarjetas y deudas. Revisá el presupuesto y la proyección de cada mes.",features:["Gastos e ingresos","Tarjetas y deudas","Presupuesto mensual"],color:"#39816a",demoType:"finance",url:"https://finanzasprodobles.netlify.app/"},
  {...base,id:"historias",name:"Historias Bíblicas",subtitle:"Relatos, libros y personajes",category:biblical,status:"Publicado",description:"Conocé los relatos de la Biblia, quiénes participaron y qué pasó antes y después. Incluye libros, personajes y pasajes para leer.",features:["Relatos ilustrados","Libros y personajes","Progreso de lectura"],color:"#df9a55",demoType:"gallery",url:"https://historias-biblicas-santiago.trimmask128.chatgpt.site"},
  {...base,id:"trazo",name:"Trazo",subtitle:"Cuaderno de prédicas",category:biblical,status:"Publicado",description:"Escribí tus prédicas, organizalas por series y consultá la Biblia mientras preparás el mensaje. Usá el modo Púlpito al compartirlo.",features:["Editor libre y bosquejo","Series","Modo Púlpito"],color:"#ca4d44",demoType:"notes",url:"https://trazo-web-santiago.trimmask128.chatgpt.site"},
  {...base,id:"raiz",name:"Raíz",subtitle:"Lectura y juegos bíblicos",category:biblical,status:"Publicado",description:"Seguí tu lectura de la Biblia y practicá con tarjetas y juegos. También podés proyectar las preguntas para jugar en grupo.",features:["Plan de lectura","Tarjetas","Juegos en grupo"],color:"#70a582",demoType:"semilla",url:"https://raiz-tarjetas.shininggecko3.chatgpt.site"},
  {...base,id:"biblia",name:"Biblia",subtitle:"Lectura y estudio",category:biblical,status:"Publicado",description:"Leé por libros y capítulos, marcá pasajes y guardá tus notas en cuadernos de estudio.",features:["66 libros","Marcas y notas","Cuadernos"],color:"#9480ce",demoType:"bible",url:"https://biblia-santiago.trimmask128.chatgpt.site"},
];

// Apply the update to the published content: the remote editor still holds v1.
// Later editor saves at this version retain the owner's edits and visibility.
export function upgradeCatalog(data: PortfolioData): PortfolioData {
  if (data.catalogVersion >= catalogVersion) return data;
  const previous = new Map(data.projects.map(project => [project.id, project]));
  const projects = catalog.map(project => ({ ...structuredClone(project), visible: previous.get(project.id)?.visible ?? true }));
  return {
    ...data, catalogVersion, projects,
    profile: {
      ...data.profile, role:"Mis aplicaciones", headline:"Hola, soy", headlineAccent:"Santi.",
      intro:"Estas son las apps que creé para organizar actividades, preparar prédicas y acompañar la lectura de la Biblia.",
      availability:"", aboutTitle:"Soy Santi", bio:"Soy Santi, pastor de jóvenes y creador de estas aplicaciones.",
      aboutDetail:"TNT nace del trabajo con nuestra comunidad. Trazo me acompaña al preparar prédicas; Biblia, Historias Bíblicas y Raíz reúnen distintas formas de leer y estudiar.",
      interests:["Comunidad","Lectura bíblica","Prédicas"], whatsapp:whatsappNumber,
      contactTitle:"Hablemos", contactText:"Si querés una versión para Android o tenés una consulta sobre las apps, escribime al 11 2503-3014.",
      footer:"Santi · Mis aplicaciones",
    },
    sections:{...data.sections,projectsTitle:"Mis apps",projectsIntro:"Abrí la versión web de cada app.",process:false},
  };
}
