import { useCallback, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useChargement } from '../hooks';
import Chargement, { EtatVide, MessageErreur } from '../components/EtatsAffichage';
import EnTetePage from '../components/EnTetePage';
import CarteIndicateur from '../components/CarteIndicateur';
import { BadgeEtatPoste, BadgePriorite, BadgeStatut } from '../components/Badges';
import { formaterIlYa } from '../lib/format';
import { estActif } from '../lib/statuts';
import {
  calculerStatistiquesLocaux,
  libelleTempsMoyen,
  trouverPosteSignale,
} from '../lib/statistiques';
import './TableauDeBord.css';

export default function DetailLocal() {
  const { localId } = useParams();
  const charger = useCallback(
    () =>
      Promise.all([
        api.trouverLocal(localId),
        api.listerPostes(localId),
        api.listerIncidents(),
        api.statistiquesLocal(localId),
      ]),
    [localId],
  );
  const { donnees, erreur } = useChargement(charger);

  const vue = useMemo(() => {
    if (!donnees) return null;
    const [local, postes, incidents, statistiquesApi] = donnees;
    const [stats] = calculerStatistiquesLocaux([local], postes, incidents);
    const idsPostes = new Set(postes.map((poste) => poste.id));
    const incidentsDuLocal = incidents.filter((incident) => idsPostes.has(incident.posteId));
    const actifs = incidentsDuLocal
      .filter((incident) => estActif(incident.statut))
      .sort((a, b) => String(b.dateSignalement).localeCompare(String(a.dateSignalement)));
    const lignesPostes = postes
      .map((poste) => {
        const duPoste = incidentsDuLocal.filter((incident) => incident.posteId === poste.id);
        return {
          poste,
          total: duPoste.length,
          actifs: duPoste.filter((incident) => estActif(incident.statut)).length,
        };
      })
      .sort((a, b) => b.actifs - a.actifs || a.poste.numero.localeCompare(b.poste.numero));
    const numerosPostes = new Map(postes.map((poste) => [poste.id, poste.numero]));
    return {
      local,
      stats,
      actifs,
      lignesPostes,
      numerosPostes,
      tempsMoyen: libelleTempsMoyen(statistiquesApi.tempsMoyenResolutionHeures),
      posteLePlusSignale: trouverPosteSignale(statistiquesApi.postePlusSignaleId, postes, incidents),
    };
  }, [donnees]);

  if (erreur) return <MessageErreur message={erreur} />;
  if (!vue) return <Chargement />;

  const { local, stats, actifs, lignesPostes, numerosPostes, tempsMoyen, posteLePlusSignale } = vue;

  return (
    <section>
      <Link to="/" className="lien-retour">
        ← Retour aux locaux
      </Link>
      <EnTetePage
        surtitre="LOCAL"
        titre={local.nom}
        description={local.batiment || 'Bâtiment non précisé'}
      >
        <Link to={`/locaux/${local.id}/postes`} className="bouton">
          Voir les postes
        </Link>
      </EnTetePage>

      <div className="indicateurs">
        <CarteIndicateur
          libelle="Incidents actifs"
          valeur={stats.nombreIncidentsActifs}
          detail={`sur ${stats.nombreIncidents} signalé${stats.nombreIncidents > 1 ? 's' : ''}`}
          ton={stats.nombreIncidentsActifs > 0 ? 'avertissement' : 'neutre'}
        />
        <CarteIndicateur
          libelle="Postes"
          valeur={stats.nombrePostes}
          detail={`${stats.nombrePostesHorsService} hors service`}
        />
        <CarteIndicateur
          libelle="Temps moyen de résolution"
          valeur={tempsMoyen}
          detail="jusqu'à la fermeture"
        />
        <CarteIndicateur
          libelle="Poste le plus signalé"
          valeur={posteLePlusSignale ? posteLePlusSignale.numero : '—'}
          detail={
            posteLePlusSignale
              ? `${posteLePlusSignale.nombre} incident${posteLePlusSignale.nombre > 1 ? 's' : ''}`
              : 'aucun incident'
          }
        />
      </div>

      <div className="tableau-bord__grille">
        <div className="panneau">
          <h2>Postes</h2>
          {lignesPostes.length === 0 ? (
            <p className="etat-info">Aucun poste enregistré pour ce local.</p>
          ) : (
            <div className="tableau-defilement">
              <table className="tableau">
                <thead>
                  <tr>
                    <th>Poste</th>
                    <th>État</th>
                    <th className="tableau__num">Actifs</th>
                    <th className="tableau__num">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {lignesPostes.map(({ poste, actifs: nbActifs, total }) => (
                    <tr key={poste.id}>
                      <td>{poste.numero}</td>
                      <td>
                        <BadgeEtatPoste etat={poste.etat} />
                      </td>
                      <td className="tableau__num">{nbActifs}</td>
                      <td className="tableau__num">{total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="panneau">
          <h2>Incidents actifs</h2>
          {actifs.length === 0 ? (
            <EtatVide titre="Aucun incident actif">Tous les postes de ce local fonctionnent.</EtatVide>
          ) : (
            <ul className="recents">
              {actifs.map((incident) => (
                <li key={incident.id}>
                  <Link to={`/incidents/${incident.id}`} className="recents__lien">
                    <span className="recents__description">{incident.description}</span>
                    <span className="recents__meta">
                      <BadgePriorite priorite={incident.priorite} />
                      <BadgeStatut statut={incident.statut} />
                      <span>
                        Poste {numerosPostes.get(incident.posteId)} · {formaterIlYa(incident.dateSignalement)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
