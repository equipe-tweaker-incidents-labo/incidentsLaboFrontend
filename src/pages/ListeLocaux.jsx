
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Chargement, { MessageErreur, EtatVide } from '../components/EtatsAffichage';
import BarreNavigation from '../components/BarreNavigation';
import EnTetePage from '../components/EnTetePage'; 
import './ListeLocaux.css';

export default function ListeLocaux() {
  const [locaux, setLocaux] = useState(null);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    api
      .listerLocaux()
      .then(setLocaux)
      .catch((e) => setErreur(e.message));
  }, []);

  return (
    <div className="page page--liste-locaux">
      <div className="page__contenu">
        <BarreNavigation />

        <main className="page__principal">
          <EnTetePage
            surtitre="ESPACE DE GESTION"
            titre="Locaux informatiques"
            description="Retrouvez vos laboratoires et consultez les postes informatiques disponibles."
          />

          <div className="locaux-resume">
            <div>
              <span className="locaux-resume__label">LOCAUX ENREGISTRÉS</span>
              <strong>{locaux ? locaux.length : '—'}</strong>
              <span className="locaux-resume__description">
                Espaces informatiques répertoriés
              </span>
            </div>

            <div className="locaux-resume__icone">
              <span>⌂</span>
            </div>
          </div>

          <div className="locaux-section-entete">
            <div>
              <h2>Vos espaces</h2>
              <p>Sélectionnez un local pour accéder à ses postes.</p>
            </div>
            {locaux && (
              <span className="locaux-compteur">
                {locaux.length} local{locaux.length > 1 ? 'x' : ''}
              </span>
            )}
          </div>

          {erreur ? (
            <MessageErreur message={erreur} />
          ) : !locaux ? (
            <Chargement texte="Chargement des locaux..." />
          ) : locaux.length === 0 ? (
            <EtatVide titre="Aucun local disponible">
              Aucun local informatique n'a été enregistré pour le moment.
            </EtatVide>
          ) : (
            <section className="locaux-grille">
              {locaux.map((local, index) => (
                <Link
                  key={local.id}
                  to={`/locaux/${local.id}/postes`}
                  className="local-carte"
                >
                  <div className="local-carte__haut">
                    <div className="local-carte__icone">
                      <span>⌂</span>
                    </div>
                    <span className="local-carte__numero">
                      LOCAL {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="local-carte__contenu">
                    <h3>{local.nom}</h3>
                    <p>{local.batiment || 'Bâtiment non précisé'}</p>
                  </div>

                  <div className="local-carte__bas">
                    <span>Consulter les postes</span>
                    <span className="local-carte__fleche">↗</span>
                  </div>
                </Link>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
