import { libelleStatut } from '../lib/libelles';
import { etatsEtapes } from '../lib/statuts';

/** Les 5 étapes de la machine à états, avec l'étape courante mise en évidence. */
export default function ParcoursStatut({ statut }) {
  return (
    <ol className="parcours" aria-label="Progression de l'incident">
      {etatsEtapes(statut).map((etape, index) => (
        <li
          key={etape.statut}
          className={`parcours__etape parcours__etape--${etape.etat}`}
          aria-current={etape.etat === 'courante' ? 'step' : undefined}
        >
          <span className="parcours__numero">{etape.etat === 'franchie' ? '✓' : index + 1}</span>
          <span className="parcours__libelle">{libelleStatut(etape.statut)}</span>
        </li>
      ))}
    </ol>
  );
}
