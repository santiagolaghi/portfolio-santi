import { z } from "zod";
import { upgradeCatalog } from "./catalog.js";

const text = (max = 400) => z.string().trim().max(max);
const webUrl = z.string().trim().max(2000).refine(value => {
  if (!value) return true;
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password; }
  catch { return false; }
}, "Usá una dirección completa que empiece con https://");
const mediaUrl = z.string().max(2000).refine(value => !value || /^\/assets\/semilla\/(library|editor|series|series-detail|pulpit|verse-preview)\.png$/.test(value) || /^\/media\/[a-f0-9-]+\.(png|jpg|webp|gif|pdf)$/.test(value) || webUrl.safeParse(value).success, "La dirección del archivo no es válida.");
export const studioPortraitUrl = "https://santi-apps-portfolio.laghisantiagonicolas.chatgpt.site/assets/santi-portrait-studio-v1.png";
// Replace the superseded portrait when reading existing content. New uploads stay editable.
const profilePhotoUrl = mediaUrl.transform(value => value === "/media/17d885f9-eef5-4b46-b09e-d4cdea828e2d.png" ? studioPortraitUrl : value);
export const demoTypes = ["tnt", "finance", "bible", "notes", "day", "semilla", "planner", "pantry", "gallery", "embed"] as const;
export const projectSchema = z.object({
  id: z.string().min(1).max(100).regex(/^[a-zA-Z0-9_-]+$/),
  name: text(90).min(1, "Cada app necesita un nombre."),
  subtitle: text(120), category: text(60).min(1),
  status: z.enum(["Proyecto", "Publicado", "En desarrollo", "Prototipo"]),
  description: text(700), problem: text(2000), solution: text(2000), contribution: text(1600),
  features: z.array(text(120)).max(15), stack: z.array(text(60)).max(15),
  url: webUrl, repoUrl: webUrl, embedUrl: webUrl, coverUrl: mediaUrl,
  gallery: z.array(mediaUrl).max(6),
  color: z.string().regex(/^#[a-fA-F0-9]{6}$/),
  demoType: z.enum(demoTypes), visible: z.boolean(), featured: z.boolean(),
  previewMode: z.enum(["auto", "real", "embed", "gallery", "none"]).default("auto"),
  realApp: z.enum(["", "tnt", "finance", "day", "bible", "planner", "pantry"]).default(""),
});
export const portfolioSchema = z.object({
  catalogVersion: z.number().int().nonnegative().default(0),
  profile: z.object({
    name: text(60).min(1), role: text(120), headline: text(120).min(1), headlineAccent: text(120),
    intro: text(600), location: text(80), availability: text(120), aboutTitle: text(150),
    bio: text(2500), aboutDetail: text(2500), interests: z.array(text(80)).max(12), photoUrl: profilePhotoUrl,
    email: z.union([z.literal(""), z.string().trim().email().max(200)]),
    whatsapp: z.string().max(30).regex(/^[0-9+\s()-]*$/, "Usá solo el número de teléfono con código de país."),
    linkedin: webUrl, github: webUrl, cvUrl: mediaUrl,
    contactTitle: text(160), contactText: text(500), footer: text(180),
  }),
  sections: z.object({
    projectsTitle: text(120), projectsIntro: text(500), methodTitle: text(150), methodIntro: text(500),
    method: z.array(z.object({ title: text(100), text: text(500) })).length(3),
    about: z.boolean(), process: z.boolean(), contact: z.boolean(),
  }),
  theme: z.enum(["violet", "blue", "green", "rose", "amber"]),
  projects: z.array(projectSchema).max(100).superRefine((projects, ctx) => {
    if (new Set(projects.map(p => p.id)).size !== projects.length) ctx.addIssue({code:z.ZodIssueCode.custom,message:"Hay identificadores de apps repetidos."});
  }),
});
export type Project = z.infer<typeof projectSchema>;
export type PortfolioData = z.infer<typeof portfolioSchema>;
export const themes = [
  { id: "green", name: "Lima", color: "#cdff6b" },
  { id: "violet", name: "Violeta", color: "#bca2ff" },
  { id: "blue", name: "Azul", color: "#80b7ff" },
  { id: "rose", name: "Rosa", color: "#ffa0c0" },
  { id: "amber", name: "Ámbar", color: "#ffcc79" },
] as const;
const baseProject = { url: "", repoUrl: "", embedUrl: "", coverUrl: "", gallery: [], stack: [], visible: true, featured: false, previewMode: "auto" as const, realApp: "" as const };
const originalPortfolio: PortfolioData = {
  catalogVersion: 0,
  profile: {
    name: "Santi", role: "Santiago Laghi · Pastor de jóvenes", headline: "Entre prédicas", headlineAccent: "y apps.",
    intro: "Creé TNT para organizar nuestra comunidad y Trazo para preparar prédicas.",
    location: "Argentina", availability: "", aboutTitle: "Mi parte en estas apps",
    bio: "Soy Santiago Laghi, pastor de jóvenes en Argentina.",
    aboutDetail: "Defino funciones, trabajo el desarrollo con asistencia de IA y pruebo los cambios.",
    interests: ["Comunidad", "Lectura bíblica", "Prédicas"],
    photoUrl: studioPortraitUrl, email: "", whatsapp: "", linkedin: "", github: "", cvUrl: "",
    contactTitle: "¿Trabajamos juntos?", contactText: "Escribime para conversar sobre una app o una propuesta de trabajo.",
    footer: "Santiago Laghi · Apps web y Android",
  },
  sections: {
    projectsTitle: "Lo que estoy creando", projectsIntro: "Abrí cada app y probala en su web.",
    methodTitle: "Cómo trabajo", methodIntro: "",
    method: [{title:"Funciones",text:""},{title:"Desarrollo",text:""},{title:"Pruebas",text:""}],
    about: true, process: false, contact: true,
  },
  theme: "green",
  projects: [],
};
export const initialPortfolio = upgradeCatalog(originalPortfolio);
export function createProjectId(): string {
  return typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `app-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;
}
export function newProject(): Project {
  return { ...baseProject, id: createProjectId(), name: "Nueva app", subtitle: "", category: "Otros", status: "En desarrollo", description: "", problem: "", solution: "", contribution: "", features: [], stack: [], gallery: [], color: "#7254e8", demoType: "gallery", visible: false };
}
export function publicPortfolio(data: PortfolioData): PortfolioData {
  return { ...data, projects: data.projects.filter(p => p.visible) };
}

