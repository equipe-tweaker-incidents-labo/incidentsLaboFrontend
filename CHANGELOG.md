# Changelog

Toutes les modifications notables de ce projet sont documentées ici.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/)
et le projet respecte le [versionnement sémantique](https://semver.org/lang/fr/).

## Non publié

### Ajouté
- 

## [1.1.0] - 2026-12-13

### Ajouté
- Tableau de bord (/tableau-de-bord) : indicateurs clés, incidents par statut et par priorité, statistiques par local (temps moyen de résolution et poste le plus signalé, via GET /api/statistiques/locaux) et derniers signalements.
- Page de détail d'un local (/locaux/:localId) : postes, incidents actifs, temps moyen de résolution et poste le plus signalé (GET /api/statistiques/locaux/{id}).
- Page « Page introuvable » pour les adresses inconnues.

## [1.0.0] - 2026-12-09

### Ajouté
- Initialisation du dépôt `incidents-labo-frontend` (React + Vite) et configuration de l'environnement de développement.
- Nouvelle identité visuelle et structure de l'interface (nom du produit, logo, palette de couleurs, typographie, mise en page et navigation repensées).
- Consultation des locaux, des postes par local et des incidents (liste, filtrage de base, signalement et détail d'un incident).
- Pipeline CI/CD GitHub Actions (build, lint/tests, analyse SonarCloud, scan Trivy, publication de l'image Docker sur GHCR et création automatique des releases)


