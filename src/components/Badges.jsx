import { LIBELLES_ETAT_POSTE, libellePriorite, libelleStatut } from '../lib/libelles';

export function BadgePriorite({ priorite }) {
  return (
    <span className={`badge badge--priorite-${priorite?.toLowerCase()}`}>
      <span className="badge__point" aria-hidden="true" />
      {libellePriorite(priorite)}
    </span>
  );
}

export function BadgeStatut({ statut }) {
  return <span className={`badge badge--statut-${statut?.toLowerCase()}`}>{libelleStatut(statut)}</span>;
}

export function BadgeEtatPoste({ etat }) {
  return (
    <span className={`badge ${etat === 'HORS_SERVICE' ? 'badge--danger' : 'badge--succes'}`}>
      {LIBELLES_ETAT_POSTE[etat] ?? etat}
    </span>
  );
}
