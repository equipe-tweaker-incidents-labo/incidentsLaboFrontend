import { estActif } from './statuts.js';
import { formaterDureeHeures } from './format.js';

/**
 * Compteurs par local calculés à partir des locaux, des postes et des incidents.
 * Ils complètent GET /api/statistiques/locaux, qui fournit le temps moyen de résolution et le
 * poste le plus signalé mais pas le nombre de postes hors service ni les incidents « actifs »
 * (ni résolus, ni fermés). Attention : `incidentsOuverts` de l'API ne compte que le statut OUVERT.
 */
export function calculerStatistiquesLocaux(locaux = [], postes = [], incidents = []) {
  return locaux.map((local) => {
    const postesDuLocal = postes.filter((poste) => poste.localId === local.id);
    const idsPostes = new Set(postesDuLocal.map((poste) => poste.id));
    const incidentsDuLocal = incidents.filter((incident) => idsPostes.has(incident.posteId));
    return {
      localId: local.id,
      nom: local.nom,
      nombreIncidents: incidentsDuLocal.length,
      nombreIncidentsActifs: incidentsDuLocal.filter((incident) => estActif(incident.statut)).length,
      nombrePostes: postesDuLocal.length,
      nombrePostesHorsService: postesDuLocal.filter((poste) => poste.etat === 'HORS_SERVICE').length,
    };
  });
}

/** Additionne les compteurs de tous les locaux. */
export function totauxLocaux(statistiques = []) {
  return statistiques.reduce(
    (totaux, local) => ({
      incidents: totaux.incidents + local.nombreIncidents,
      incidentsActifs: totaux.incidentsActifs + local.nombreIncidentsActifs,
      postes: totaux.postes + local.nombrePostes,
      postesHorsService: totaux.postesHorsService + local.nombrePostesHorsService,
    }),
    { incidents: 0, incidentsActifs: 0, postes: 0, postesHorsService: 0 },
  );
}

/** Compte les éléments par valeur de `champ`, avec un zéro pour chaque clé attendue. */
export function compterPar(elements = [], champ, cles = []) {
  const comptes = Object.fromEntries(cles.map((cle) => [cle, 0]));
  elements.forEach((element) => {
    if (element[champ] in comptes) comptes[element[champ]] += 1;
  });
  return comptes;
}

/**
 * Poste désigné par l'API comme le plus signalé : { numero, nombre } (nombre d'incidents du poste),
 * ou null quand l'API n'en désigne aucun (local sans incident) ou que le poste est introuvable.
 */
export function trouverPosteSignale(postePlusSignaleId, postes = [], incidents = []) {
  if (postePlusSignaleId === null || postePlusSignaleId === undefined) return null;
  const poste = postes.find((candidat) => candidat.id === postePlusSignaleId);
  if (!poste) return null;
  return {
    numero: poste.numero,
    nombre: incidents.filter((incident) => incident.posteId === poste.id).length,
  };
}

/** L'API renvoie 0 quand aucun incident du local n'a été fermé : on affiche « — » plutôt que 0 min. */
export function libelleTempsMoyen(heures) {
  return heures > 0 ? formaterDureeHeures(heures) : '—';
}