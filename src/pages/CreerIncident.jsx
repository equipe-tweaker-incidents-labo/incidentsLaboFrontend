import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { MessageErreur } from '../components/EtatsAffichage';
import BarreNavigation from '../components/BarreNavigation';
import EnTetePage from '../components/EnTetePage'; 
import './CreerIncident.css';

export default function CreerIncident() {
  const navigate = useNavigate();

  const [postes, setPostes] = useState([]);
  const [description, setDescription] = useState('');
  const [priorite, setPriorite] = useState('MOYENNE');
  const [posteId, setPosteId] = useState('');
  const [technicienAssigne, setTechnicienAssigne] = useState('');
  const [erreur, setErreur] = useState(null);
  const [enCours, setEnCours] = useState(false);

  useEffect(() => {
    api
      .listerPostes()
      .then(setPostes)
      .catch((e) => setErreur(e.message));
  }, []);

  async function soumettre(evenement) {
    evenement.preventDefault();
    setErreur(null);

    if (!posteId) {
      setErreur('Veuillez sélectionner un poste.');
      return;
    }

    setEnCours(true);

    try {
      const incident = await api.creerIncident({
        description,
        priorite,
        posteId: Number(posteId),
        technicienAssigne: technicienAssigne || null,
      });

      navigate(`/incidents/${incident.id}`);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setEnCours(false);
    }
  }

  return (
    <div className="page page--creer-incident">
      <div className="page__contenu">
        <BarreNavigation />

        <main className="page__principal">
          <EnTetePage
            surtitre="CENTRE DE SIGNALISATION"
            titre="Signaler un incident"
            description="Décrivez le problème rencontré afin de permettre son traitement."
          />

          <div className="incident-info-bandeau">
            <span className="incident-info-bandeau__icone">ⓘ</span>
            <p>
              Fournissez le plus de détails possible pour faciliter
              l'identification et la résolution du problème.
            </p>
          </div>

          {erreur && <MessageErreur message={erreur} />}

          <form className="incident-formulaire" onSubmit={soumettre}>
            <div className="incident-formulaire__entete">
              <div>
                <span>FORMULAIRE DE DÉCLARATION</span>
                <h2>Informations de l'incident</h2>
              </div>
              <span className="incident-formulaire__badge">NOUVEAU</span>
            </div>

            <div className="incident-formulaire__corps">
              <div className="incident-champ">
                <label htmlFor="description">
                  Description du problème <span>*</span>
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez le problème rencontré, les symptômes observés et les circonstances..."
                  required
                  rows={5}
                />
                <small>Une description précise facilite le diagnostic.</small>
              </div>

              <div className="incident-formulaire__grille">
                <div className="incident-champ">
                  <label htmlFor="poste">
                    Poste concerné <span>*</span>
                  </label>
                  <select
                    id="poste"
                    value={posteId}
                    onChange={(e) => setPosteId(e.target.value)}
                    required
                  >
                    <option value="">Sélectionner un poste</option>
                    {postes.map((poste) => (
                      <option key={poste.id} value={poste.id}>
                        Poste {poste.numero} — {poste.etat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="incident-champ">
                  <label htmlFor="priorite">Niveau de priorité</label>
                  <select
                    id="priorite"
                    value={priorite}
                    onChange={(e) => setPriorite(e.target.value)}
                  >
                    <option value="HAUTE">Haute</option>
                    <option value="MOYENNE">Moyenne</option>
                    <option value="BASSE">Basse</option>
                  </select>
                </div>
              </div>

              <div className="incident-champ">
                <label htmlFor="technicien">
                  Technicien assigné
                  <span className="incident-champ__optionnel">OPTIONNEL</span>
                </label>
                <input
                  id="technicien"
                  type="text"
                  value={technicienAssigne}
                  onChange={(e) => setTechnicienAssigne(e.target.value)}
                  placeholder="Nom du technicien responsable"
                />
              </div>
            </div>

            <div className="incident-formulaire__pied">
              <p><span>*</span> Champs obligatoires</p>
              <button
                type="submit"
                className="incident-bouton-principal"
                disabled={enCours}
              >
                {enCours ? 'Envoi en cours...' : 'Envoyer le signalement'}
                {!enCours && <span> →</span>}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
