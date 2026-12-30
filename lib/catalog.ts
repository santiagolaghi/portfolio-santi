import type { PortfolioData, Project } from "./portfolio";

export const catalogVersion = 3;
export const androidPhone = "1125033014";
export const whatsappNumber = "5491125033014";
export const projectContact = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hola Santi, vi tu portfolio y quiero conversar sobre un proyecto.")}`;
export const appGroups = ["Apps para el día a día", "Apps bíblicas"] as const;
export function androidContact(app?: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(app ? `Hola Santi, quiero la versión Android de ${app}.` : "Hola Santi, quiero consultar por una app para Android.")}`;
}

const base = { url:"",repoUrl:"",embedUrl:"",coverUrl:"",gallery:[],stack:[],visible:true,featured:false,previewMode:"none" as const,realApp:"" as const,problem:"",solution:"",contribution:"" };
const biblical = appGroups[1];
const catalog: Project[] = [
  {...base,id:"tnt",name:"TNT",subtitle:"Organización de la comunidad",category:appGroups[0],status:"Publicado",description:"Una app para organizar las actividades, los equipos y la asistencia de nuestra comunidad.",problem:"TNT nace del trabajo con nuestra comunidad: reunir la organización de las actividades en un mismo lugar.",features:["Equipos","Actividades","Asistencia"],color:"#7756df",demoType:"tnt",featured:true,url:"https://trastornadores.vercel.app"},
  {...base,id:"finanzas",name:"Finanzas Pro",subtitle:"Finanzas personales",category:appGroups[0],status:"Publicado",description:"Organizá ingresos, gastos, tarjetas y deudas. Revisá el presupuesto y la proyección de cada mes.",features:["Gastos e ingresos","Tarjetas y deudas","Presupuesto mensual"],color:"#39816a",demoType:"finance",url:"https://finanzasprodobles.netlify.app/"},
  {...base,id:"historias",name:"Historias Bíblicas",subtitle:"Relatos, libros y personajes",category:biblical,status:"Publicado",description:"Conocé los relatos de la Biblia, quiénes participaron y qué pasó antes y después. Incluye libros, personajes y pasajes para leer.",features:["Relatos ilustrados","Libros y personajes","Progreso de lectura"],color:"#df9a55",demoType:"gallery",url:"https://historias-biblicas-santiago.trimmask128.chatgpt.site"},
  {...base,id:"trazo",name:"Trazo",subtitle:"Cuaderno de prédicas",category:biblical,status:"Publicado",description:"Un cuaderno para escribir prédicas, reunirlas en series y consultar la Biblia. Al compartir el mensaje, el modo Púlpito acompaña la lectura.",problem:"Trazo parte de la preparación de prédicas: pasar de las notas y el bosquejo al momento de compartir el mensaje.",features:["Editor libre y bosquejo","Series","Modo Púlpito"],color:"#ca4d44",demoType:"notes",url:"https://trazo-web-santiago.trimmask128.chatgpt.site"},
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
      ...data.profile, role:"Santiago Laghi · Pastor de jóvenes", headline:"Entre prédicas", headlineAccent:"y apps.",
      intro:"Soy Santi. Creé TNT para organizar nuestra comunidad y Trazo para preparar prédicas. También estoy trabajando en otras formas de leer y estudiar la Biblia. Acá podés probar mis apps.",
      availability:"", aboutTitle:"Mi parte en estas apps", bio:"Soy Santiago Laghi, pastor de jóvenes en Argentina. TNT nace del trabajo con nuestra comunidad; Trazo, de la preparación de prédicas.",
      aboutDetail:"Defino las funciones y los recorridos de cada app, trabajo el desarrollo con asistencia de IA y pruebo los cambios para ajustar lo que no funciona. En este portfolio podés abrir los proyectos y recorrerlos por tu cuenta.",
      interests:["Comunidad","Lectura bíblica","Prédicas"], whatsapp:whatsappNumber,
      contactTitle:"¿Trabajamos juntos?", contactText:"Escribime para conversar sobre una app, una necesidad de tu iglesia o una propuesta de trabajo. Mi WhatsApp es 11 2503-3014.",
      footer:"Santiago Laghi · Apps web y Android",
    },
    sections:{...data.sections,projectsTitle:"Lo que estoy creando",projectsIntro:"Empezá por TNT y Trazo para conocer mi trabajo con la comunidad y las prédicas. Cada app tiene su propia web para que puedas probarla.",process:false},
  };
}

