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
