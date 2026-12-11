import "server-only";
import { apiGet } from "@/lib/api";

// Contenus de la page d'accueil.
// Source : l'API (gérée depuis l'admin). Si l'API ne répond pas, on affiche ces
// contenus de repli, repris de l'ancien site : la page n'est jamais vide.

export type Programme = { slug: string; nomFr: string; descriptionFr: string | null; image: string | null };
export type Temoignage = { nom: string; roleFr: string | null; temoignageFr: string | null; image: string | null };
export type Ambassadrice = { nom: string; roleFr: string | null; image: string | null };
export type Partenaire = { nom: string; image: string | null; lien: string | null };
export type Actualite = { slug: string; titreFr: string; extraitFr: string | null; image: string | null; datePub: string | null };

const fallback = {
  programmes: [
    { slug: "womancode-academy", nomFr: "WomanCode Academy", image: "/assets/img/schedule/01.jpg",
      descriptionFr: "Le programme de formation pour développer les compétences numériques, professionnelles, entrepreneuriales et de leadership des femmes et des jeunes filles." },
    { slug: "elenge-mwasi-connekt", nomFr: "Elenge Mwasi Connekt", image: "/assets/img/schedule/02.jpg",
      descriptionFr: "Prépare les jeunes filles à l'émancipation, à l'autonomisation et à l'insertion professionnelle grâce aux métiers du digital associés au leadership." },
    { slug: "digi-elle", nomFr: "Digi'Elle", image: "/assets/img/community/classe.jpg",
      descriptionFr: "Un programme de leadership pour identifier, former et accompagner les futures ambassadrices WomanCode." },
    { slug: "nana-digital-tour", nomFr: "Nana Digital Tour", image: "/assets/img/community/formation.jpg",
      descriptionFr: "Une tournée de conférences, de sensibilisation et de formation qui rapproche les jeunes filles des opportunités du numérique." },
    { slug: "femme-elite", nomFr: "Femme Élite", image: "/assets/img/schedule/03.jpg",
      descriptionFr: "Accompagne les femmes dans le développement du leadership, des compétences professionnelles et de leur capacité à entreprendre." },
  ] satisfies Programme[],
  temoignages: [
    { nom: "Claime Batsimba Miafouna", roleFr: "Graphiste designer et photographe", image: "/assets/img/community/claime.jpeg",
      temoignageFr: "Avant WomanCode, je ne connaissais presque rien au graphisme. C'est grâce à cette formation que j'ai appris à créer des visuels et à retoucher des photos. Petit à petit, j'ai développé une passion qui m'a conduite vers la photographie." },
    { nom: "Gloire-Étonnante", roleFr: "Étudiante en réseaux et télécommunications", image: "/assets/img/community/gloire.jpeg",
      temoignageFr: "Autrefois, mon ordinateur ne me servait qu'à regarder des vidéos. Vous m'avez ouvert les yeux sur les possibilités qu'offre le numérique. Mon rêve est désormais d'offrir à d'autres les mêmes opportunités." },
  ] satisfies Temoignage[],
  ambassadrices: [
    { nom: "Jess Emmanuelle Ipari Bouanga", roleFr: "Présidente des ambassadrices", image: "/assets/img/community/jess.jpeg" },
    { nom: "Mandzila Gault Nature", roleFr: "Ambassadrice, entrepreneure", image: "/assets/img/community/nature.jpeg" },
    { nom: "Priscille Idéale Okato", roleFr: "Ambassadrice, entrepreneure", image: "/assets/img/community/priscille.jpeg" },
  ] satisfies Ambassadrice[],
  partenaires: [
    { nom: "PNUD Congo", image: "/assets/img/partner/01.png", lien: null },
    { nom: "Lamuka", image: "/assets/img/partner/02.png", lien: null },
    { nom: "YouthConnekt", image: "/assets/img/partner/youthconnekt.jpg", lien: null },
    { nom: "Women Techmakers", image: "/assets/img/partner/wtm.png", lien: null },
    { nom: "Elba Africa", image: "/assets/img/partner/elba.jpg", lien: null },
  ] satisfies Partenaire[],
  actualites: [
    { slug: "womancode-forme-200-nouvelles-ambassadrices", titreFr: "WomanCode forme 200 nouvelles ambassadrices", extraitFr: null, image: "/assets/img/blog/01.jpg", datePub: null },
    { slug: "le-nana-digital-tour-fait-etape-a-pointe-noire", titreFr: "Le Nana Digital Tour fait étape à Pointe-Noire", extraitFr: null, image: "/assets/img/blog/02.jpg", datePub: null },
    { slug: "womancode-s-ouvre-a-l-afrique-cap-sur-le-togo", titreFr: "WomanCode s'ouvre à l'Afrique : cap sur le Togo", extraitFr: null, image: "/assets/img/blog/03.jpg", datePub: null },
  ] satisfies Actualite[],
};

const orFallback = <T,>(data: T[] | null, fb: T[]) => (data && data.length > 0 ? data : fb);

// Liste complète des ambassadrices (page « Nos ambassadrices »).
export async function getAmbassadrices() {
  return orFallback(await apiGet<Ambassadrice[]>("/ambassadrices"), fallback.ambassadrices);
}

// Membres du bureau (page « Le bureau »), gérés dans l'admin (table Equipe).
// Repli : seule la présidence, connue avec certitude ; le reste s'ajoute depuis l'admin.
export type Membre = { nom: string; roleFr: string | null; bioFr: string | null; image: string | null };
const bureauFallback: Membre[] = [
  { nom: "Do-Justel PIANDA", roleFr: "Présidente", image: null,
    bioFr: "Ambassadrice Google Women Techmakers au Congo, CEO de Lamuka Académie Digitale et cofondatrice de MASTA." },
];
export async function getBureau() {
  return orFallback(await apiGet<Membre[]>("/equipe"), bureauFallback);
}

// ---------- Galerie ----------
export type Photo = { titreFr: string | null; image: string };
const galerieFallback: Photo[] = [
  { image: "/assets/img/hero/slider-2.jpg", titreFr: "Atelier d'échanges dans les locaux de WomanCode" },
  { image: "/assets/img/schedule/03.jpg", titreFr: "Moment de célébration en fin d'atelier" },
  { image: "/assets/img/venue/02.jpg", titreFr: "Une intervenante partage son expérience avec les participantes" },
  { image: "/assets/img/schedule/01.jpg", titreFr: "Cercle de discussion entre participantes et formateurs" },
  { image: "/assets/img/schedule/02.jpg", titreFr: "Accompagnement individuel lors d'une conférence" },
  { image: "/assets/img/venue/01.jpg", titreFr: "Participantes attentives pendant une formation" },
  { image: "/assets/img/blog/03.jpg", titreFr: "Prise de parole au pupitre lors d'une conférence" },
  { image: "/assets/img/community/classe.jpg", titreFr: "Une classe de participantes WomanCode" },
  { image: "/assets/img/community/formation.jpg", titreFr: "Séance de formation WomanCode" },
  { image: "/assets/img/community/pratique.jpg", titreFr: "Atelier pratique sur ordinateur" },
  { image: "/assets/img/hero/slider-1.jpg", titreFr: "Une participante présente son travail sur ordinateur" },
  { image: "/assets/img/hero/slider-3.jpg", titreFr: "Un participant pose une question lors d'une conférence" },
];
export async function getGalerie() {
  return orFallback(await apiGet<Photo[]>("/galerie"), galerieFallback).filter((p) => p.image);
}

// ---------- Actualités ----------
export type ActualiteDetail = Actualite & { contenuFr: string | null };

export async function getActualites() {
  return orFallback(await apiGet<Actualite[]>("/actualites"), fallback.actualites);
}

// Article complet depuis l'API ; à défaut, l'entrée de repli (titre, image) si le slug est connu.
export async function getActualite(slug: string): Promise<ActualiteDetail | null> {
  if (!/^[a-z0-9-]{1,160}$/.test(slug)) return null;
  const item = await apiGet<ActualiteDetail>(`/actualites/${slug}`);
  if (item) return item;
  const fb = fallback.actualites.find((a) => a.slug === slug);
  return fb ? { ...fb, contenuFr: null } : null;
}

export async function getTemoignages() {
  return orFallback(await apiGet<Temoignage[]>("/temoignages"), fallback.temoignages);
}

export async function getPartenaires() {
  return orFallback(await apiGet<Partenaire[]>("/partenaires"), fallback.partenaires).filter(
    (p) => p.image && p.nom !== "WomanCode",
  );
}

// Les 5 appels partent en parallèle : le temps total = l'appel le plus lent, pas la somme.
export async function getHomeContent() {
  const [programmes, temoignages, ambassadrices, partenaires, actualites] = await Promise.all([
    apiGet<Programme[]>("/programmes"),
    apiGet<Temoignage[]>("/temoignages"),
    apiGet<Ambassadrice[]>("/ambassadrices"),
    apiGet<Partenaire[]>("/partenaires"),
    apiGet<Actualite[]>("/actualites"),
  ]);
  return {
    programmes: orFallback(programmes, fallback.programmes),
    temoignages: orFallback(temoignages, fallback.temoignages),
    ambassadrices: orFallback(ambassadrices, fallback.ambassadrices),
    partenaires: orFallback(partenaires, fallback.partenaires).filter((p) => p.image && p.nom !== "WomanCode"),
    actualites: orFallback(actualites, fallback.actualites).slice(0, 3),
  };
}
