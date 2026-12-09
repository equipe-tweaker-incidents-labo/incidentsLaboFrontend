const FORMAT_DATE_HEURE = new Intl.DateTimeFormat('fr-CA', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

/** « 1 déc. 2026, 09 h 30 » à partir d'une date ISO de l'API; « — » si absente ou invalide. */
export function formaterDateHeure(dateIso) {
  if (!dateIso) return '—';
  const date = new Date(dateIso);
  return Number.isNaN(date.getTime()) ? '—' : FORMAT_DATE_HEURE.format(date);
}

/** Temps écoulé lisible : « à l'instant », « il y a 5 min », « il y a 3 h », « il y a 2 j ». */
export function formaterIlYa(dateIso, maintenant = new Date()) {
  if (!dateIso) return '—';
  const minutes = Math.floor((maintenant.getTime() - new Date(dateIso).getTime()) / 60000);
  if (Number.isNaN(minutes)) return '—';
  if (minutes < 1) return 'à l’instant';
  if (minutes < 60) return `il y a ${minutes} min`;
  const heures = Math.floor(minutes / 60);
  if (heures < 24) return `il y a ${heures} h`;
  return `il y a ${Math.floor(heures / 24)} j`;
}

/** Durée en heures (nombre décimal de l'API) → « 45 min », « 3,5 h », « 2,1 j ». */
export function formaterDureeHeures(heures) {
  if (heures === null || heures === undefined) return '—';
  if (heures < 1) return `${Math.round(heures * 60)} min`;
  if (heures < 48) return `${heures.toLocaleString('fr-CA', { maximumFractionDigits: 1 })} h`;
  return `${(heures / 24).toLocaleString('fr-CA', { maximumFractionDigits: 1 })} j`;
}

/**
 * Chaîne de requête à partir d'un objet de filtres, en ignorant les valeurs vides.
 * { localId: 1, statut: '', texte: 'écran' } → « ?localId=1&texte=%C3%A9cran »
 */
export function construireRequete(filtres = {}) {
  const parametres = new URLSearchParams();
  for (const [cle, valeur] of Object.entries(filtres)) {
    if (valeur !== null && valeur !== undefined && String(valeur).trim() !== '') {
      parametres.set(cle, String(valeur).trim());
    }
  }
  const requete = parametres.toString();
  return requete ? `?${requete}` : '';
}
