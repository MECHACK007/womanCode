// Description des contenus « simples » de l'admin (une liste + un formulaire chacun).
// Lu par les pages serveur et par le formulaire client : uniquement des données.

export type Champ = {
  name: string;
  label: string;
  type: "texte" | "zone" | "image" | "lien" | "etoiles";
  requis?: boolean;
  max: number;
  lignes?: number;
  aide?: string;
  placeholder?: string;
};

export type Module = {
  cle: string; // segment d'URL dans l'admin et dans l'API
  titre: string;
  nouveau: string;
  quoi: string; // pour « Supprimer définitivement … ? »
  intro: string;
  lienSite: string; // page publique où le contenu apparaît
  champTitre: string; // champ affiché comme titre dans la liste
  champInfo?: string; // champ affiché en 2e colonne
  colonneInfo: string;
  champs: Champ[];
  /** Formulaire en étapes : titre et aide de chaque étape (infos, texte long, image). */
  etapes: { infos: Etape; texte?: Etape; image: Etape };
  /** La photo d'abord (galerie : l'image est l'essentiel). */
  imageDabord?: boolean;
  conseils: string[];
};

type Etape = { titre: string; aide?: string };

const ordre = "Ordre d'affichage : 1 place l'élément en premier.";
const brouillon = "Pour le cacher sans le perdre, passez-le en « Brouillon ».";

const nom: Champ = { name: "nom", label: "Nom", type: "texte", requis: true, max: 190 };
const role: Champ = { name: "roleFr", label: "Rôle", type: "texte", max: 190 };
const image: Champ = { name: "image", label: "Photo", type: "image", max: 255 };

export const MODULES: Record<string, Module> = {
  temoignages: {
    cle: "temoignages", titre: "Témoignages", nouveau: "Nouveau témoignage", quoi: "ce témoignage",
    intro: "Les paroles de bénéficiaires affichées sur la page Témoignages et l'accueil.",
    lienSite: "/temoignages", champTitre: "nom", champInfo: "roleFr", colonneInfo: "Rôle",
    champs: [
      nom,
      { ...role, placeholder: "Étudiante, graphiste…" },
      { name: "note", label: "Note", type: "etoiles", max: 5, aide: "Facultatif · de 1 à 5 étoiles" },
      { name: "temoignageFr", label: "Témoignage", type: "zone", max: 5000, lignes: 7, placeholder: "Ce que WomanCode a changé pour elle, avec ses mots." },
      image,
    ],
    etapes: {
      infos: { titre: "La personne", aide: "Qui témoigne ?" },
      texte: { titre: "Son témoignage", aide: "Ses mots, tels qu'elle les a dits." },
      image: { titre: "Sa photo", aide: "Facultatif. Une photo de face, bien éclairée." },
    },
    conseils: [
      "Le témoignage s'affiche sur la page Témoignages et sur l'accueil.",
      "Les visiteurs peuvent aussi en déposer depuis le site : ils arrivent ici « À valider », et vous êtes prévenu par e-mail.",
      "Quelques phrases suffisent : un témoignage court se lit mieux.",
      ordre,
    ],
  },
  ambassadrices: {
    cle: "ambassadrices", titre: "Ambassadrices", nouveau: "Nouvelle ambassadrice", quoi: "cette ambassadrice",
    intro: "Le réseau des ambassadrices WomanCode (page Nos ambassadrices).",
    lienSite: "/ambassadrices", champTitre: "nom", champInfo: "roleFr", colonneInfo: "Rôle",
    champs: [nom, { ...role, placeholder: "Ambassadrice Brazzaville, développeuse…" }, { name: "bioFr", label: "Biographie", type: "zone", max: 5000, lignes: 7, placeholder: "Son parcours, son engagement…" }, image],
    etapes: {
      infos: { titre: "L'ambassadrice", aide: "Son nom et son rôle." },
      texte: { titre: "Sa biographie", aide: "Facultatif. Quelques lignes sur son parcours." },
      image: { titre: "Sa photo", aide: "Un portrait, de préférence vertical." },
    },
    conseils: ["Elle apparaît sur la page Nos ambassadrices.", ordre, brouillon],
  },
  equipe: {
    cle: "equipe", titre: "Bureau", nouveau: "Nouveau membre", quoi: "ce membre",
    intro: "Les membres du bureau (page Le bureau). La présidente est détectée par son rôle.",
    lienSite: "/bureau", champTitre: "nom", champInfo: "roleFr", colonneInfo: "Rôle",
    champs: [nom, { ...role, placeholder: "Présidente, trésorière…" }, { name: "bioFr", label: "Biographie", type: "zone", max: 5000, lignes: 6, placeholder: "Son parcours, son rôle au bureau…" }, image],
    etapes: {
      infos: { titre: "Le membre", aide: "Son nom et sa fonction au bureau." },
      texte: { titre: "Sa biographie", aide: "Facultatif. Quelques lignes sur son parcours." },
      image: { titre: "Sa photo", aide: "Un portrait, de préférence vertical." },
    },
    conseils: ["La présidente est reconnue par son rôle : écrivez « Présidente ».", ordre, brouillon],
  },
  partenaires: {
    cle: "partenaires", titre: "Partenaires", nouveau: "Nouveau partenaire", quoi: "ce partenaire",
    intro: "Les logos affichés sur la page Partenaires et l'accueil.",
    lienSite: "/partenaires", champTitre: "nom", champInfo: "lien", colonneInfo: "Site web",
    champs: [
      nom,
      { name: "lien", label: "Site web", type: "lien", max: 255, placeholder: "https://…", aide: "Facultatif" },
      { ...image, label: "Logo" },
    ],
    etapes: {
      infos: { titre: "Le partenaire", aide: "Son nom et, si possible, son site web." },
      image: { titre: "Le logo", aide: "PNG sur fond transparent de préférence." },
    },
    conseils: ["Le logo s'affiche sur la page Partenaires et sur l'accueil.", "Avec un site web, un clic sur le logo mène au partenaire.", ordre],
  },
  galerie: {
    cle: "galerie", titre: "Galerie", nouveau: "Nouvelle photo", quoi: "cette photo",
    intro: "Les photos de la page Galerie.",
    lienSite: "/galerie", champTitre: "titreFr", colonneInfo: "",
    champs: [
      { name: "titreFr", label: "Description de la photo", type: "texte", max: 255, aide: "Une phrase qui dit ce qu'on voit (lue aux personnes malvoyantes). Ex. : « Des jeunes filles en formation à Brazzaville »" },
      { ...image, requis: true },
    ],
    etapes: {
      image: { titre: "La photo", aide: "Obligatoire : c'est elle qui s'affiche dans la galerie." },
      infos: { titre: "La légende", aide: "Facultatif, mais utile aux personnes malvoyantes." },
    },
    imageDabord: true,
    conseils: ["Les photos s'affichent sur la page Galerie et sur l'accueil.", "La légende décrit en quelques mots ce qu'on voit sur la photo.", ordre],
  },
};

export const getModule = (cle: string): Module | null => (Object.hasOwn(MODULES, cle) ? MODULES[cle] : null);
