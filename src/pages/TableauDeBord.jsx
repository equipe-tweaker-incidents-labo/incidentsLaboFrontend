import { useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useChargement } from '../hooks';
import Chargement, { EtatVide, MessageErreur } from '../components/EtatsAffichage';
import EnTetePage from '../components/EnTetePage';
import CarteIndicateur from '../components/CarteIndicateur';
import { BadgePriorite, BadgeStatut } from '../components/Badges';
import { ETAPES_STATUT, LIBELLES_PRIORITE, LIBELLES_STATUT, PRIORITES } from '../lib/libelles';
import { formaterIlYa } from '../lib/format';
import { estActif } from '../lib/statuts';
import {
  calculerStatistiquesLocaux,
  compterPar,
  libelleTempsMoyen,
  totauxLocaux,
  trouverPosteSignale,
} from '../lib/statistiques';
import './TableauDeBord.css';

const TON_PRIORITE = { HAUTE: 'danger', MOYENNE: 'avertissement', BASSE: 'info' };

function Repartition({ cles, libelles, comptes, total, ton = () => 'neutre' }) {
  return (
    <ul className="repartition">
      {cles.map((cle) => (
        <li key={cle} className="repartition__ligne">
          <span>{libelles[cle]}</span>
          <div className="repartition__piste">
            <div
              className={`repartition__barre repartition__barre--${ton(cle)}`}
              style={{ width: total ? `${(comptes[cle] / total) * 100}%` : '0%' }}
            />
          </div>
          <span className="repartition__nombre">{comptes[cle]}</span>
        </li>
      ))}
    </ul>
  );
}

/** Un indicateur ne prend sa couleur d'alerte que s'il y a quelque chose à signaler. */
const tonSiPositif = (valeur, ton) => (valeur > 0 ? ton : 'neutre');

export default function TableauDeBord() {
  const charger = useCallback(
    () =>
      Promise.all([
        api.listerLocaux(),
        api.listerPostes(),
        api.listerIncidents(),
        api.statistiquesLocaux(),
      ]),
    [],
  );
  const { donnees, erreur } = useChargement(charger);

  const resume = useMemo(() => {
    if (!donnees) return null;
    const [locaux, postes, incidents, statistiques] = donnees;
    const actifs = incidents.filter((incident) => estActif(incident.statut));
    const statistiquesApi = new Map(statistiques.map((stats) => [stats.localId, stats]));
    const parLocal = calculerStatistiquesLocaux(locaux, postes, incidents).map((local) => {
      const api = statistiquesApi.get(local.localId);
      return {
        ...local,
        tempsMoyen: libelleTempsMoyen(api?.tempsMoyenResolutionHeures),
        posteLePlusSignale: trouverPosteSignale(api?.postePlusSignaleId, postes, incidents),
      };
    });
    return {
      total: incidents.length,
      totaux: totauxLocaux(parLocal),
      parLocal,
      parStatut: compterPar(incidents, 'statut', ETAPES_STATUT),
      parPriorite: compterPar(actifs, 'priorite', PRIORITES),
      nombreActifs: actifs.length,
      recents: [...incidents]
        .sort((a, b) => String(b.dateSignalement).localeCompare(String(a.dateSignalement)))
        .slice(0, 5),
    };
  }, [donnees]);

  if (erreur) return <MessageErreur message={erreur} />;
  if (!resume) return <Chargement />;

  const { total, totaux, parLocal, parStatut, parPriorite, nombreActifs, recents } = resume;

  return (
    <section>
      <EnTetePage
        surtitre="VUE D'ENSEMBLE"
        titre="Tableau de bord"
        description="L'état des incidents et des postes dans l'ensemble des laboratoires."
      />

      <div className="indicateurs">
        <CarteIndicateur
          libelle="Incidents actifs"
          valeur={nombreActifs}
          detail={`sur ${total} signalé${total > 1 ? 's' : ''}`}
        />
        <CarteIndicateur
          libelle="Haute priorité"
          valeur={parPriorite.HAUTE}
          detail="parmi les incidents actifs"
          ton={tonSiPositif(parPriorite.HAUTE, 'danger')}
        />
        <CarteIndicateur
          libelle="Non assignés"
          valeur={parStatut.OUVERT}
          detail="en attente d'un technicien"
          ton={tonSiPositif(parStatut.OUVERT, 'avertissement')}
        />
        <CarteIndicateur
          libelle="Postes hors service"
          valeur={totaux.postesHorsService}
          detail={`sur ${totaux.postes} poste${totaux.postes > 1 ? 's' : ''}`}
          ton={tonSiPositif(totaux.postesHorsService, 'danger')}
        />
      </div>

      {total === 0 ? (
        <EtatVide titre="Aucun incident signalé">
          Les statistiques apparaîtront dès qu'un incident sera signalé.
        </EtatVide>
      ) : (
        <div className="tableau-bord__grille">
          <div className="tableau-bord__colonne">
            <div className="panneau">
              <h2>Incidents par statut</h2>
              <Repartition
                cles={ETAPES_STATUT}
                libelles={LIBELLES_STATUT}
                comptes={parStatut}
                total={total}
              />
            </div>
            <div className="panneau">
              <h2>Priorité des incidents actifs</h2>
              <Repartition
                cles={PRIORITES}
                libelles={LIBELLES_PRIORITE}
                comptes={parPriorite}
                total={nombreActifs}
                ton={(cle) => TON_PRIORITE[cle]}
              />
            </div>
          </div>

          <div className="panneau">
            <h2>Derniers signalements</h2>
            <ul className="recents">
              {recents.map((incident) => (
                <li key={incident.id}>
                  <Link to={`/incidents/${incident.id}`} className="recents__lien">
                    <span className="recents__description">{incident.description}</span>
                    <span className="recents__meta">
                      <BadgePriorite priorite={incident.priorite} />
                      <BadgeStatut statut={incident.statut} />
                      <span>{formaterIlYa(incident.dateSignalement)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="panneau">
        <h2>Par local</h2>
        {parLocal.length === 0 ? (
          <p className="etat-info">Aucun local enregistré.</p>
        ) : (
          <div className="tableau-defilement">
            <table className="tableau">
              <thead>
                <tr>
                  <th>Local</th>
                  <th className="tableau__num">Incidents actifs</th>
                  <th className="tableau__num">Postes hors service</th>
                  <th className="tableau__num">Temps moyen de résolution</th>
                  <th>Poste le plus signalé</th>
                </tr>
              </thead>
              <tbody>
                {parLocal.map((local) => (
                  <tr key={local.localId}>
                    <td>
                      <Link to={`/locaux/${local.localId}`}>{local.nom}</Link>
                    </td>
                    <td className="tableau__num">{local.nombreIncidentsActifs}</td>
                    <td className="tableau__num">
                      {local.nombrePostesHorsService} / {local.nombrePostes}
                    </td>
                    <td className="tableau__num">{local.tempsMoyen}</td>
                    <td>
                      {local.posteLePlusSignale
                        ? `Poste ${local.posteLePlusSignale.numero} (${local.posteLePlusSignale.nombre})`
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
