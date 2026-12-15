# Sauvegardes et restauration

## Ce qui est sauvegardé
| Élément | Où | Pourquoi |
|---|---|---|
| Base de données MySQL | `DATABASE_URL` (`backend/.env`) | actualités, programmes, témoignages, demandes, comptes de l'équipe, journal |
| Fichiers téléversés | `frontend/uploads/` (ou `UPLOAD_DIR`) | photos et vidéos ajoutées depuis l'administration (hors git) |

**À conserver à part, en lieu sûr** : le fichier `backend/.env` (mots de passe et secrets). Il n'est volontairement pas dans les sauvegardes.

## Faire une sauvegarde
```
cd backend
npm run sauvegarde
```
Crée dans `backend/sauvegardes/` deux fichiers datés :
`womancode-AAAA-MM-JJ_HHMMSS-bdd.sql.gz` et `…-uploads.tar.gz`. Le script vérifie que l'export de la base est complet
et que l'archive se relit, puis supprime les anciennes sauvegardes : on garde les **7 plus récentes** et la plus récente de chacune des **4 semaines** précédentes.

Code de sortie : `0` tout est bon, `1` échec, `2` sauvegarde faite mais copie hors serveur échouée.

## Rendre la sauvegarde automatique
**Linux (serveur de production)** — `crontab -e`, chaque nuit à 2 h 30 :
```
30 2 * * * cd /chemin/vers/backend && /usr/bin/node scripts/sauvegarde.mjs >> sauvegardes/journal.log 2>&1
```
**Windows** — Planificateur de tâches : action « Démarrer un programme » `node`, arguments `scripts\sauvegarde.mjs`, dossier de départ `…\backend`, déclencheur quotidien.

Prérequis sur la machine : `mysqldump`, `mysql` et `tar`. S'ils ne sont pas dans le PATH, renseignez `MYSQLDUMP_BIN` et `MYSQL_BIN`.

## Une copie hors du serveur (important)
Une sauvegarde qui reste sur la même machine ne protège pas d'une panne ou d'un vol de cette machine.
Définissez `BACKUP_COPIE_VERS` (disque externe, dossier synchronisé, stockage monté…) : chaque sauvegarde y est copiée.
Pour un stockage en ligne, synchronisez le dossier `sauvegardes/` avec un outil comme `rclone`. Les sauvegardes contiennent
**toutes les données personnelles** (demandes, e-mails) : stockez-les dans un espace privé, idéalement chiffré.

## Restaurer
```
npm run restauration                                   # liste les sauvegardes disponibles
npm run restauration -- --bdd womancode-2026-12-15_023000-bdd.sql.gz --uploads womancode-2026-12-15_023000-uploads.tar.gz
```
- Une confirmation est demandée (tapez `RESTAURER`).
- L'état actuel est d'abord sauvegardé (`womancode-avant-restauration-…`, jamais supprimé par la rotation).
- La base est remplacée ; l'ancien dossier d'uploads est mis de côté (`uploads.avant-restauration-…`), pas supprimé.
- Ensuite, redémarrez l'API et le site.

## À faire régulièrement
Une sauvegarde jamais restaurée n'est pas une preuve. Tous les trimestres, restaurez-en une dans une base de test
(`DATABASE_URL` pointant vers une base vide) et vérifiez que le site fonctionne.
