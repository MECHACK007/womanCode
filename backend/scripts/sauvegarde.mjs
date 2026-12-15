// Sauvegarde complète : base de données MySQL + fichiers téléversés (frontend/uploads).
// Usage : npm run sauvegarde        (à planifier chaque nuit, voir SAUVEGARDES.md)
// Code de sortie : 0 = tout est bon ; 1 = échec de la sauvegarde ; 2 = sauvegarde faite mais copie hors serveur échouée.
import { chargerEnv, copierAilleurs, creerSauvegarde, dossiers, faireRotation, taille } from "./sauvegarde-lib.mjs";

await chargerEnv();
const debut = Date.now();
const entier = (v, defaut) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : defaut);

try {
  const r = await creerSauvegarde();
  console.log(`✔ Base de données : ${r.fichierBdd} (${taille(r.tailleBdd)})`);
  console.log(r.fichierUploads ? `✔ Fichiers téléversés : ${r.fichierUploads} (${taille(r.tailleUploads)})` : "• Aucun fichier téléversé pour l'instant : rien à archiver.");

  const rot = await faireRotation(entier(process.env.BACKUP_GARDER_JOURS, 7), entier(process.env.BACKUP_GARDER_SEMAINES, 4));
  console.log(`✔ Rotation : ${rot.gardes} sauvegarde(s) conservée(s), ${rot.supprimes.length} ancienne(s) supprimée(s).`);

  let code = 0;
  try {
    const cible = await copierAilleurs([r.fichierBdd, r.fichierUploads]);
    console.log(cible ? `✔ Copie hors du serveur : ${cible}` : "• Pas de copie hors du serveur (BACKUP_COPIE_VERS non défini) : une panne de la machine perdrait aussi les sauvegardes.");
  } catch (e) {
    console.error(`✖ Copie hors du serveur impossible : ${e.message}`);
    code = 2;
  }
  console.log(`Terminé en ${((Date.now() - debut) / 1000).toFixed(1)} s — dossier : ${dossiers().sauvegardes}`);
  process.exit(code);
} catch (e) {
  console.error(`✖ Sauvegarde ÉCHOUÉE : ${e.message}`);
  process.exit(1);
}
