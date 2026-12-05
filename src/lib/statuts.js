import { ETAPES_STATUT } from './libelles.js';

/** Position (0 à 4) d'un statut dans le parcours OUVERT → FERME; -1 si inconnu. */
export function indexEtape(statut) {
  return ETAPES_STATUT.indexOf(statut);
}

/**
 * État visuel de chaque étape du parcours pour un incident :
 * « franchie » (passée), « courante » ou « a-venir ».
 */
export function etatsEtapes(statutActuel) {
  const courant = indexEtape(statutActuel);
  return ETAPES_STATUT.map((statut, index) => ({
    statut,
    etat: index < courant ? 'franchie' : index === courant ? 'courante' : 'a-venir',
  }));
}

/** Un incident est actif tant qu'il n'est ni résolu ni fermé (même règle que l'API). */
export function estActif(statut) {
  return statut !== 'RESOLU' && statut !== 'FERME';
}

/** Totaux du tableau de bord à partir de GET /api/statistiques. */
export function totauxStatistiques(statistiques = []) {
  return statistiques.reduce(
    (totaux, local) => ({
      incidentsOuverts: totaux.incidentsOuverts + local.nombreIncidentsOuverts,
      incidents: totaux.incidents + local.nombreIncidents,
      postes: totaux.postes + local.nombrePostes,
      postesHorsService: totaux.postesHorsService + local.nombrePostesHorsService,
    }),
    { incidentsOuverts: 0, incidents: 0, postes: 0, postesHorsService: 0 },
  );
}
