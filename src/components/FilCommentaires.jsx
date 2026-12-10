import { useState } from 'react';

export default function FilCommentaires({
  commentaires = [],
  onAjouterCommentaire,
  chargement,
  erreur,
}) {
  const [auteur, setAuteur] = useState('');
  const [contenu, setContenu] = useState('');
  const [erreurForm, setErreurForm] = useState(null);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  async function handleSoumettre(e) {
    e.preventDefault();
    setErreurForm(null);

    if (!contenu.trim()) {
      setErreurForm('Veuillez saisir un commentaire.');
      return;
    }

    setEnvoiEnCours(true);
    try {
      await onAjouterCommentaire({
        auteur: auteur.trim() || 'Technicien',
        contenu: contenu.trim(),
      });
      setContenu('');
    } catch (err) {
      setErreurForm(err.message || "Impossible d'ajouter le commentaire.");
    } finally {
      setEnvoiEnCours(false);
    }
  }

  return (
    <section className="detail-section detail-commentaires">
      <div className="detail-section__entete">
        <div>
          <span className="detail-section__surtitre">SUIVI</span>
          <h2>Commentaires</h2>
        </div>
      </div>

      {chargement && <p className="detail-etat">Chargement des commentaires...</p>}
      {!chargement && erreur && <p className="detail-erreur">{erreur}</p>}

      {!chargement && !erreur && commentaires.length === 0 && (
        <p className="detail-vide">Aucun commentaire pour cet incident.</p>
      )}

      {!chargement && !erreur && commentaires.length > 0 && (
        <ul className="commentaires-liste">
          {commentaires.map((com, index) => {
            const dateRaw = com.dateCreation || com.date;
            const dateFormatee = dateRaw
              ? new Date(dateRaw).toLocaleString('fr-CA')
              : '';

            return (
              <li key={com.id ?? index} className="commentaire-item">
                <div className="commentaire-entete">
                  <strong>{com.auteur || 'Utilisateur'}</strong>
                  {dateFormatee && (
                    <time className="commentaire-date" dateTime={dateRaw}>
                      {dateFormatee}
                    </time>
                  )}
                </div>
                <p className="commentaire-texte">{com.contenu}</p>
              </li>
            );
          })}
        </ul>
      )}

      <form className="commentaire-formulaire" onSubmit={handleSoumettre}>
        <div className="commentaire-champ">
          <label htmlFor="commentaire-auteur">Auteur</label>
          <input
            id="commentaire-auteur"
            type="text"
            value={auteur}
            onChange={(e) => setAuteur(e.target.value)}
            placeholder="Ex. Technicien ou Étudiant"
            disabled={envoiEnCours}
          />
        </div>

        <div className="commentaire-champ">
          <label htmlFor="commentaire-contenu">Commentaire</label>
          <textarea
            id="commentaire-contenu"
            rows={3}
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            placeholder="Ajouter une note de suivi..."
            disabled={envoiEnCours}
          />
        </div>

        {erreurForm && <p className="detail-erreur">{erreurForm}</p>}

        <button type="submit" className="detail-action" disabled={envoiEnCours}>
          {envoiEnCours ? 'Envoi...' : 'Ajouter un commentaire'}
        </button>
      </form>
    </section>
  );
}