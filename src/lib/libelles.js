// Libellés affichés à l'utilisateur pour les valeurs techniques de l'API.

export const ETAPES_STATUT = ['OUVERT', 'ASSIGNE', 'EN_COURS', 'RESOLU', 'FERME'];

export const LIBELLES_STATUT = {
  OUVERT: 'Ouvert',
  ASSIGNE: 'Assigné',
  EN_COURS: 'En cours',
  RESOLU: 'Résolu',
  FERME: 'Fermé',
};

export const PRIORITES = ['HAUTE', 'MOYENNE', 'BASSE'];

export const LIBELLES_PRIORITE = {
  HAUTE: 'Haute',
  MOYENNE: 'Moyenne',
  BASSE: 'Basse',
};

export const LIBELLES_ETAT_POSTE = {
  FONCTIONNEL: 'Fonctionnel',
  HORS_SERVICE: 'Hors service',
};

/** Libellé de l'action qui fait passer un incident vers ce statut (boutons du détail). */
export const ACTIONS_STATUT = {
  ASSIGNE: 'Marquer assigné',
  EN_COURS: 'Commencer la réparation',
  RESOLU: 'Marquer résolu',
  FERME: 'Fermer définitivement',
};

export function libelleStatut(statut) {
  return LIBELLES_STATUT[statut] ?? statut ?? '—';
}

export function libellePriorite(priorite) {
  return LIBELLES_PRIORITE[priorite] ?? priorite ?? '—';
}

/** Libellé du bouton de transition; une réouverture RESOLU → EN_COURS a un libellé dédié. */
export function libelleAction(statutActuel, cible) {
  if (statutActuel === 'RESOLU' && cible === 'EN_COURS') {
    return 'Rouvrir (problème revenu)';
  }
  return ACTIONS_STATUT[cible] ?? libelleStatut(cible);
}
