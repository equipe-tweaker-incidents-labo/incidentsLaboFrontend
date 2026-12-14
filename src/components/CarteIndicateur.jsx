import './CarteIndicateur.css';

/**
 * Un chiffre clé du tableau de bord.
 * ton : 'neutre' (défaut), 'danger', 'avertissement' ou 'succes'.
 */
export default function CarteIndicateur({ libelle, valeur, detail, ton = 'neutre' }) {
  return (
    <div className={`indicateur indicateur--${ton}`}>
      <span className="indicateur__libelle">{libelle}</span>
      <strong className="indicateur__valeur">{valeur}</strong>
      {detail && <span className="indicateur__detail">{detail}</span>}
    </div>
  );
}
