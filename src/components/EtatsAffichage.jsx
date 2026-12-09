export default function Chargement({ texte = 'Chargement…' }) {
  return (
    <p className="etat etat--info" role="status">
      <span className="etat__spinner" aria-hidden="true" />
      {texte}
    </p>
  );
}

export function MessageErreur({ message }) {
  return (
    <p className="etat etat--erreur" role="alert">
      {message}
    </p>
  );
}

export function EtatVide({ titre, children }) {
  return (
    <div className="etat-vide">
      <strong>{titre}</strong>
      {children && <p>{children}</p>}
    </div>
  );
}