import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { construireRequete, formaterDateHeure, formaterDureeHeures, formaterIlYa } from './format.js';

describe('construireRequete', () => {
  it('ignore les valeurs vides, nulles ou faites d’espaces', () => {
    assert.equal(construireRequete({ localId: 1, statut: '', priorite: null, texte: '  ' }), '?localId=1');
  });

  it('encode les caractères spéciaux et retire les espaces superflus', () => {
    assert.equal(construireRequete({ texte: ' écran noir ' }), '?texte=%C3%A9cran+noir');
  });

  it('retourne une chaîne vide sans filtre', () => {
    assert.equal(construireRequete({}), '');
    assert.equal(construireRequete(), '');
  });
});

describe('formaterIlYa', () => {
  const maintenant = new Date('2026-12-01T12:00:00Z');

  it('gère minutes, heures et jours', () => {
    assert.equal(formaterIlYa('2026-12-01T11:59:40Z', maintenant), 'à l’instant');
    assert.equal(formaterIlYa('2026-12-01T11:55:00Z', maintenant), 'il y a 5 min');
    assert.equal(formaterIlYa('2026-12-01T09:00:00Z', maintenant), 'il y a 3 h');
    assert.equal(formaterIlYa('2026-11-28T12:00:00Z', maintenant), 'il y a 3 j');
  });

  it('retourne un tiret pour une date absente ou invalide', () => {
    assert.equal(formaterIlYa(null, maintenant), '—');
    assert.equal(formaterIlYa('pas une date', maintenant), '—');
  });
});

describe('formaterDureeHeures', () => {
  it('choisit l’unité selon la durée', () => {
    assert.equal(formaterDureeHeures(0.5), '30 min');
    assert.equal(formaterDureeHeures(3.5), '3,5 h');
    assert.equal(formaterDureeHeures(72), '3 j');
  });

  it('retourne un tiret sans donnée', () => {
    assert.equal(formaterDureeHeures(null), '—');
  });
});

describe('formaterDateHeure', () => {
  it('retourne un tiret pour une date absente ou invalide', () => {
    assert.equal(formaterDateHeure(undefined), '—');
    assert.equal(formaterDateHeure('n’importe quoi'), '—');
  });

  it('formate une date valide en français', () => {
    assert.match(formaterDateHeure('2026-12-01T09:30:00'), /2026/);
  });
});
