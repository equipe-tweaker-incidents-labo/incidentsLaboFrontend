export default function EnTetePage({ surtitre, titre, description, children }) {
  return (
    <header className="entete-page">
      <div>
        {surtitre && <p className="entete-page__surtitre">{surtitre}</p>}
        <h1>{titre}</h1>
        {description && <p className="entete-page__description">{description}</p>}
      </div>
      {children && <div className="entete-page__actions">{children}</div>}
    </header>
  );
}