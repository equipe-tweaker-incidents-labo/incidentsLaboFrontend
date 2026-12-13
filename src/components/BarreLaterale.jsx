import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';

const classeLien = ({ isActive }) =>
  isActive
    ? 'barre-laterale__lien barre-laterale__lien--actif'
    : 'barre-laterale__lien';

export default function BarreLaterale() {
  return (
    <aside className="barre-laterale">
      <Link to="/" className="barre-laterale__marque">
        <Logo taille={28} />
        <span>
          <span className="barre-laterale__nom">Sentinelle</span>
          <span className="barre-laterale__slogan">Incidents des laboratoires</span>
        </span>
      </Link>

      <nav aria-label="Navigation principale" className="barre-laterale__liens">
        <NavLink to="/" end className={classeLien}>Tableau de bord</NavLink>
        <NavLink to="/incidents" end className={classeLien}>Incidents</NavLink>
        <NavLink to="/locaux" className={classeLien}>Locaux</NavLink>
        <NavLink to="/incidents/nouveau" className={classeLien}>Signaler un incident</NavLink>
      </nav>
    </aside>
  );
}