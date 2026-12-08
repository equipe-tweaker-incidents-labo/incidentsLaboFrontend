
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import Chargement, { MessageErreur } from '../components/EtatsAffichage';
import BarreNavigation from '../components/BarreNavigation';
import ParcoursStatut from '../components/ParcoursStatut';
import EnTetePage from '../components/EnTetePage'; 
import './DetailIncident.css';

const STATUTS = ['OUVERT', 'ASSIGNE', 'EN_COURS', 'RESOLU', 'FERME'];

export default function DetailIncident() {
  const { id } = useParams();

  const [incident, setIncident] = useState(null);
  const [poste, setPoste] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [enCours, setEnCours] = useState(false);

  const charger = useCallback(() => {
    api
      .trouverIncident(id)
      .then((incidentCharge) => {
        setIncident(incidentCharge);
        return api.trouverPoste(incidentCharge.posteId);
      })
      .then(setPoste)
      .catch((e) => setErreur(e.message));
  }, [id]);

  useEffect(() => {
    charger();
  }, [charger]);

  async function changerStatut(nouveauStatut) {
    setErreur(null);
    setEnCours(true);

    try {
      const miseAJour = await api.changerStatutIncident(id, nouveauStatut);
      setIncident(miseAJour);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setEnCours(false);
    }
  }

  const prioriteClasse = incident
    ? incident.priorite.toLowerCase()
    : '';

  if (!incident && erreur) {
    return <MessageErreur message={erreur} />;
  }

  if (!incident) {
    return <Chargement texte="Chargement de l'incident..." />;
  }

  return (
    <div className="page page--detail-incident">
      <div className="page__contenu">
        <BarreNavigation />

        <main className="page__principal">
          <Link to="/incidents" className="detail-retour">
            ← Retour aux incidents
          </Link>

          <EnTetePage
            surtitre="CENTRE DE GESTION"
            titre={`Incident #${incident.id}`}
            description="Consultez les informations et suivez le traitement de cet incident."
          />

          {erreur && <MessageErreur message={erreur} />}

          <section className="detail-resume">
            <div>
              <span className="detail-resume__label">DESCRIPTION DU PROBLÈME</span>
              <h2>{incident.description}</h2>
              <span className="detail-resume__date">
                Signalé le {new Date(incident.dateSignalement).toLocaleString('fr-CA')}
              </span>
            </div>

            <div className={`detail-priorite detail-priorite--${prioriteClasse}`}>
              <span>PRIORITÉ</span>
              <strong>{incident.priorite}</strong>
            </div>
          </section>

          <section className="detail-section">
            <div className="detail-section__entete">
              <div>
                <span className="detail-section__surtitre">SUIVI</span>
                <h2>Progression de l'incident</h2>
              </div>
              <span className={`detail-statut detail-statut--${incident.statut.toLowerCase()}`}>
                {incident.statut.replace('_', ' ')}
              </span>
            </div>

            <div className="detail-parcours">
              <ParcoursStatut statut={incident.statut} />
            </div>
          </section>

          <section className="detail-section">
            <div className="detail-section__entete">
              <div>
                <span className="detail-section__surtitre">INFORMATIONS</span>
                <h2>Détails de l'incident</h2>
              </div>
            </div>

            <div className="detail-informations">
              <div className="detail-information">
                <span>POSTE CONCERNÉ</span>
                <strong>
                  {poste ? `Poste ${poste.numero}` : 'Chargement...'}
                </strong>
                <small>{poste ? poste.etat : '—'}</small>
              </div>

              <div className="detail-information">
                <span>TECHNICIEN ASSIGNÉ</span>
                <strong>{incident.technicienAssigne || 'Non assigné'}</strong>
                <small>Responsable du traitement</small>
              </div>

              <div className="detail-information">
                <span>IDENTIFIANT</span>
                <strong>#{incident.id}</strong>
                <small>Référence de l'incident</small>
              </div>
            </div>
          </section>

          <section className="detail-section detail-actions">
            <div className="detail-section__entete">
              <div>
                <span className="detail-section__surtitre">GESTION</span>
                <h2>Modifier le statut</h2>
                <p>Sélectionnez le nouveau statut de cet incident.</p>
              </div>
            </div>

            <div className="detail-actions__boutons">
              {STATUTS.map((statut) => (
                <button
                  key={statut}
                  type="button"
                  className={`detail-action detail-action--${statut.toLowerCase()} ${
                    statut === incident.statut ? 'detail-action--actif' : ''
                  }`}
                  disabled={enCours || statut === incident.statut}
                  onClick={() => changerStatut(statut)}
                >
                  {statut.replace('_', ' ')}
                  {statut === incident.statut && <span> ✓</span>}
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
