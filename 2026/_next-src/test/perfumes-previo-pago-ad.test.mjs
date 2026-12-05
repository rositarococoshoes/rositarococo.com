import test from 'node:test';
import assert from 'node:assert/strict';

import { PRODUCTS } from '../src/lib/perfumes-previo-pago-data.js';
import { findAdProduct, normalizeAdName } from '../src/lib/perfumes-previo-pago-ad.js';

const idFor = (adName) => findAdProduct(PRODUCTS, adName)?.id || null;

test('normaliza el nombre del anuncio', () => {
  assert.equal(normalizeAdName('  Lattafa  Asad  '), 'lattafa-asad');
  assert.equal(normalizeAdName('La Vivacité Intensa'), 'la-vivacite-intensa');
});

test('el nombre del anuncio con fecha encuentra el perfume por sufijo', () => {
  assert.equal(idFor('12112026-lattafa-asad'), 'lattafa--asad');
  assert.equal(idFor('12112026 Lattafa Asad'), 'lattafa--asad');
  assert.equal(idFor('12112026-armaf-club-de-nuit-sillage'), 'armaf--club-de-nuit-sillage');
  assert.equal(idFor('12112026-lattafa-yara-pink'), 'lattafa--yara-pink');
  assert.equal(idFor('12112026-maison-alhambra-eternal-touch'), 'maison-alhambra--eternal-touch');
});

test('no confunde un perfume con sus variantes', () => {
  assert.equal(idFor('12112026-lattafa-asad-bourbon'), 'lattafa--asad-bourbon');
  assert.equal(idFor('12112026-lattafa-asad-zanzibar'), 'lattafa--asad-zanzibar');
  assert.equal(idFor('12112026-lattafa-asad-elixir'), 'lattafa--asad-elixir');
});

test('ignora el sufijo de copia o test del anuncio', () => {
  assert.equal(idFor('12112026-lattafa-asad-copia'), 'lattafa--asad');
  assert.equal(idFor('12112026-lattafa-asad-test'), 'lattafa--asad');
  assert.equal(idFor('12112026-lattafa-asad-v2'), 'lattafa--asad');
});

test('resuelve marcas con espacios o nombres parciales', () => {
  assert.equal(idFor('12112026-lattafa-pisa'), 'lattafa-pride--pisa');
  assert.equal(idFor('12112026-rave-now'), 'rave-lattafa--now');
});

test('no elige un perfume de otra marca', () => {
  assert.equal(idFor('12112026-lattafa-king'), null);
});

test('sin coincidencia no reordena', () => {
  assert.equal(idFor(''), null);
  assert.equal(idFor('12112026-vacaciones'), null);
});
