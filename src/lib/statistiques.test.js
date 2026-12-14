import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculerStatistiquesLocaux,
  compterPar,
  libelleTempsMoyen,
  totauxLocaux,
  trouverPosteSignale,
} from './statistiques.js';

const locaux = [
  { id: 1, nom: 'A-101' },
  { id: 2, nom: 'B-202' },
];

const postes = [
  { id: 10, numero: 'PC-01', etat: 'FONCTIONNEL', localId: 1 },
  { id: 11, numero: 'PC-02', etat: 'HORS_SERVICE', localId: 1 },
  { id: 20, numero: 'PC-03', etat: 'FONCTIONNEL', localId: 2 },
];

const incidents = [
  { id: 1, posteId: 10, statut: 'OUVERT', priorite: 'HAUTE' },
  { id: 2, posteId: 10, statut: 'RESOLU', priorite: 'BASSE' },
  { id: 3, posteId: 11, statut: 'EN_COURS', priorite: 'MOYENNE' },
  { id: 4, posteId: 20, statut: 'FERME', priorite: 'BASSE' },
];

describe('calculerStatistiquesLocaux', () => {
  const [local1, local2] = calculerStatistiquesLocaux(locaux, postes, incidents);

  it("compte les incidents d'un local, dont les actifs (ni résolus ni fermés)", () => {
    assert.equal(local1.nombreIncidents, 3);
    assert.equal(local1.nombreIncidentsActifs, 2);
  });

  it("n'attribue pas à un local les incidents des postes d'un autre", () => {
    assert.equal(local2.nombreIncidents, 1);
    assert.equal(local2.nombreIncidentsActifs, 0);
  });

  it('compte les postes et les postes hors service', () => {
    assert.equal(local1.nombrePostes, 2);
    assert.equal(local1.nombrePostesHorsService, 1);
    assert.equal(local2.nombrePostesHorsService, 0);
  });

  it('retourne une liste vide sans local', () => {
    assert.deepEqual(calculerStatistiquesLocaux(), []);
  });
});

describe('totauxLocaux', () => {
  it('additionne les compteurs de tous les locaux', () => {
    const totaux = totauxLocaux(calculerStatistiquesLocaux(locaux, postes, incidents));
    assert.deepEqual(totaux, { incidents: 4, incidentsActifs: 2, postes: 3, postesHorsService: 1 });
  });

  it('retourne des zéros sans local', () => {
    assert.equal(totauxLocaux().incidents, 0);
  });
});

describe('compterPar', () => {
  it('met un zéro pour chaque clé attendue', () => {
    assert.deepEqual(compterPar([], 'statut', ['OUVERT', 'FERME']), { OUVERT: 0, FERME: 0 });
  });

  it('compte par valeur et ignore les valeurs inconnues', () => {
    const comptes = compterPar(
      [{ statut: 'OUVERT' }, { statut: 'OUVERT' }, { statut: 'AUTRE' }],
      'statut',
      ['OUVERT', 'FERME'],
    );
    assert.deepEqual(comptes, { OUVERT: 2, FERME: 0 });
  });
});

describe('trouverPosteSignale', () => {
  it('retourne le numéro du poste et son nombre d’incidents', () => {
    assert.deepEqual(trouverPosteSignale(10, postes, incidents), { numero: 'PC-01', nombre: 2 });
  });

  it("retourne null quand l'API ne désigne aucun poste", () => {
    assert.equal(trouverPosteSignale(null, postes, incidents), null);
    assert.equal(trouverPosteSignale(undefined, postes, incidents), null);
  });

  it('retourne null quand le poste est introuvable', () => {
    assert.equal(trouverPosteSignale(999, postes, incidents), null);
  });
});

describe('libelleTempsMoyen', () => {
  it('affiche « — » quand aucun incident n’a été fermé (0 renvoyé par l’API)', () => {
    assert.equal(libelleTempsMoyen(0), '—');
  });

  it('formate une durée en heures', () => {
    assert.equal(libelleTempsMoyen(0.5), '30 min');
  });
});