
import { NavLink } from 'react-router-dom';
import './BarreNavigation.css';

export default function BarreNavigation() {
  return (
    <header className="barre-navigation">
      <div className="barre-navigation__marque">
        <div className="barre-navigation__icone">
          <span>◈</span>
        </div>

        <div className="barre-navigation__identite">
          <strong>Sentinelle</strong>
          <span>Gestion des laboratoires</span>
        </div>
      </div>

      <nav className="barre-navigation__liens">
        <NavLink to="/" end>
          Locaux
        </NavLink>

        <NavLink to="/incidents">
          Incidents
        </NavLink>

        <NavLink
          to="/incidents/nouveau"
          className="barre-navigation__nouveau"
        >
          <span>+</span>
          Signaler un incident
        </NavLink>
      </nav>
    </header>
  );
}
