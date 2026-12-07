import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { libelleAction, libellePriorite, libelleStatut } from './libelles.js';
import { estActif, etatsEtapes, indexEtape, totauxStatistiques } from './statuts.js';

describe('etatsEtapes', () => {
  it('marque les étapes passées, courante et à venir', () => {
    const etats = etatsEtapes('EN_COURS').map((etape) => etape.etat);
    assert.deepEqual(etats, ['franchie', 'franchie', 'courante', 'a-venir', 'a-venir']);
  });

  it('indexEtape retourne -1 pour un statut inconnu', () => {
    assert.equal(indexEtape('INCONNU'), -1);
  });
});

describe('estActif', () => {
  it('est faux seulement pour RESOLU et FERME', () => {
    assert.equal(estActif('OUVERT'), true);
    assert.equal(estActif('EN_COURS'), true);
    assert.equal(estActif('RESOLU'), false);
    assert.equal(estActif('FERME'), false);
  });
});

describe('totauxStatistiques', () => {
  it('additionne les compteurs de tous les locaux', () => {
    const totaux = totauxStatistiques([
      { nombreIncidentsOuverts: 2, nombreIncidents: 3, nombrePostes: 3, nombrePostesHorsService: 1 },
      { nombreIncidentsOuverts: 1, nombreIncidents: 1, nombrePostes: 2, nombrePostesHorsService: 0 },
    ]);
    assert.deepEqual(totaux, { incidentsOuverts: 3, incidents: 4, postes: 5, postesHorsService: 1 });
  });

  it('retourne des zéros pour une liste vide', () => {
    assert.equal(totauxStatistiques().incidents, 0);
  });
});

describe('libellés', () => {
  it('traduit les valeurs connues et garde les inconnues', () => {
    assert.equal(libelleStatut('EN_COURS'), 'En cours');
    assert.equal(libellePriorite('HAUTE'), 'Haute');
    assert.equal(libelleStatut('AUTRE'), 'AUTRE');
    assert.equal(libelleStatut(undefined), '—');
  });

  it('a un libellé spécial pour la réouverture', () => {
    assert.equal(libelleAction('RESOLU', 'EN_COURS'), 'Rouvrir (problème revenu)');
    assert.equal(libelleAction('ASSIGNE', 'EN_COURS'), 'Commencer la réparation');
  });
});
