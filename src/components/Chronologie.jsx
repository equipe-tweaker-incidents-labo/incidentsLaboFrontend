export default function Chronologie({ historique = [], chargement, erreur }) {
  return (
    <section className="detail-section detail-chronologie">
      <div className="detail-section__entete">
        <div>
          <span className="detail-section__surtitre">HISTORIQUE</span>
          <h2>Chronologie des statuts</h2>
        </div>
      </div>

      {chargement && <p className="detail-etat">Chargement de l'historique...</p>}
      {!chargement && erreur && <p className="detail-erreur">{erreur}</p>}

      {!chargement && !erreur && historique.length === 0 && (
        <p className="detail-vide">Aucun changement de statut enregistré.</p>
      )}

      {!chargement && !erreur && historique.length > 0 && (
        <ol className="chronologie-liste">
          {historique.map((entree, index) => {
            const transition = entree.ancienStatut
              ? `${entree.ancienStatut.replace('_', ' ')} → ${entree.nouveauStatut.replace('_', ' ')}`
              : `Création (${entree.nouveauStatut.replace('_', ' ')})`;

            const dateFormatee = entree.dateChangement
              ? new Date(entree.dateChangement).toLocaleString('fr-CA')
              : '';

            return (
              <li key={entree.id ?? index} className="chronologie-item">
                <strong className="chronologie-transition">{transition}</strong>
                {dateFormatee && (
                  <time className="chronologie-date" dateTime={entree.dateChangement}>
                    {dateFormatee}
                  </time>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}