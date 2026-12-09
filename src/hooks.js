import { useCallback, useEffect, useState } from 'react';

/**
 * Charge des données asynchrones et expose { donnees, erreur, chargement, recharger }.
 * `charger` doit être stable (useCallback) : il est relancé quand il change.
 * Les réponses arrivées après le démontage du composant sont ignorées.
 */
export function useChargement(charger) {
  const [etat, setEtat] = useState({ donnees: null, erreur: null, chargement: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let actif = true;
    setEtat((precedent) => ({ ...precedent, chargement: true }));
    charger()
      .then((donnees) => actif && setEtat({ donnees, erreur: null, chargement: false }))
      .catch((e) => actif && setEtat({ donnees: null, erreur: e.message, chargement: false }));
    return () => {
      actif = false;
    };
  }, [charger, version]);

  const recharger = useCallback(() => setVersion((v) => v + 1), []);
  return { ...etat, recharger };
}