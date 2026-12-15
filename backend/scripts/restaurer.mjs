// Restauration depuis une sauvegarde.
//   npm run restauration                                  → liste les sauvegardes disponibles
//   npm run restauration -- --bdd <fichier-bdd.sql.gz> [--uploads <fichier-uploads.tar.gz>] [--oui]
// Avant d'écraser quoi que ce soit, l'état actuel est sauvegardé (« avant-restauration »),
// et l'ancien dossier d'uploads est mis de côté, jamais supprimé.
import path from "node:path";
import readline from "node:readline/promises";
import { chargerEnv, configBdd, creerSauvegarde, dossiers, listerSauvegardes, restaurerBase, restaurerFichiers, taille } from "./sauvegarde-lib.mjs";

await chargerEnv();
const args = process.argv.slice(2);
const valeur = (nom) => { const i = args.indexOf(nom); return i >= 0 ? args[i + 1] : undefined; };
const resoudre = (f) => (f && !path.isAbsolute(f) && !f.includes("/") && !f.includes("\\") ? path.join(dossiers().sauvegardes, f) : f && path.resolve(f));

const bdd = resoudre(valeur("--bdd"));
const uploads = resoudre(valeur("--uploads"));

if (!bdd && !uploads) {
  const liste = await listerSauvegardes();
  console.log(`Sauvegardes dans ${dossiers().sauvegardes} :`);
  if (!liste.length) console.log("  (aucune)");
  for (const s of liste) console.log(`  ${s.nom}  (${taille(s.taille)})`);
  console.log("\nPour restaurer : npm run restauration -- --bdd <fichier-bdd.sql.gz> [--uploads <fichier-uploads.tar.gz>]");
  process.exit(0);
}

try {
  const c = configBdd();
  console.log("ATTENTION : la restauration REMPLACE les données actuelles.");
  if (bdd) console.log(`  • Base « ${c.base} » sur ${c.hote} ← ${bdd}`);
  if (uploads) console.log(`  • Dossier des fichiers téléversés ← ${uploads}`);

  if (!args.includes("--oui")) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const reponse = await rl.question('\nTapez RESTAURER pour confirmer (autre chose = annuler) : ');
    rl.close();
    if (reponse.trim() !== "RESTAURER") { console.log("Annulé. Rien n'a été modifié."); process.exit(0); }
  }

  const filet = await creerSauvegarde("avant-restauration");
  console.log(`✔ État actuel mis à l'abri : ${filet.fichierBdd}`);
  if (bdd) { await restaurerBase(bdd); console.log("✔ Base de données restaurée."); }
  if (uploads) {
    const ancien = await restaurerFichiers(uploads);
    console.log(`✔ Fichiers restaurés.${ancien ? ` Ancien dossier conservé : ${ancien}` : ""}`);
  }
  console.log("Terminé. Redémarrez l'API et le site pour repartir sur des données propres.");
} catch (e) {
  console.error(`✖ Restauration ÉCHOUÉE : ${e.message}`);
  process.exit(1);
}
