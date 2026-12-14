import { Link } from 'react-router-dom';
import EnTetePage from '../components/EnTetePage';

export default function PageIntrouvable() {
  return (
    <section>
      <EnTetePage
        surtitre="ERREUR 404"
        titre="Page introuvable"
        description="Cette adresse ne mène à aucune page de Sentinelle."
      />
      <Link to="/" className="bouton bouton--principal">
        Retour aux locaux
      </Link>
    </section>
  );
}
