import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import {
  CBU_ROUTE,
  FAMILY_LABEL,
  GENDER_LABEL,
  PAYMENT_METHODS,
  PRICING,
  PRODUCTS,
  PRODUCT_KIND,
  THANK_YOU_ROUTE,
  discountFor,
} from '../src/lib/perfumes-privada-data.js';
import {
  calculateSubtotal,
  calculateTotal,
  cbuSavingsFor,
  describeCart,
  getCbuRoute,
  getThankYouRoute,
} from '../src/lib/perfumes-privada-utils.js';

const cartOf = (...ids) => ids.map((productId) => ({ productId, id: productId }));
const A = PRODUCTS[0].id;
const B = PRODUCTS[10].id;
const C = PRODUCTS[39].id;

test('el catálogo tiene 40 perfumes sin duplicar los 3 que ya estaban', () => {
  assert.equal(PRODUCTS.length, 40);
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, 40, 'hay ids repetidos');
  for (const id of ['cher-dieciocho', 'eclaire', 'la-vie-est-belle']) {
    assert.equal(PRODUCTS.filter((p) => p.id === id).length, 1, `${id} duplicado`);
  }
  assert.ok(PRODUCTS.some((p) => p.id === 'sauvage-elixir' && p.gender === 'masculino'));
  assert.ok(PRODUCTS.some((p) => p.id === 'yara-elixir'), 'Yara Elixir es otro Yara');
});

test('todos valen lo mismo y su foto existe en la carpeta de la privada', () => {
  const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
  for (const p of PRODUCTS) {
    assert.equal(p.price, 43000, `${p.id} precio de tarjeta`);
    assert.equal(p.cbuPrice, 38000, `${p.id} precio de transferencia`);
    assert.equal(p.cost, 9000, `${p.id} costo`);
    assert.ok(GENDER_LABEL[p.gender], `${p.id} género inválido`);
    assert.ok(FAMILY_LABEL[p.family], `${p.id} familia inválida`);
    assert.equal(p.images.length, 1, `${p.id} sin foto`);
    const file = path.join(publicDir, p.images[0].replace('/2026/', ''));
    assert.ok(existsSync(file), `${p.id} foto faltante: ${file}`);
  }
});

test('los escalones son $43.000/$70.000/$86.000 y por transferencia $38.000/$63.000/$76.000', () => {
  assert.deepEqual(
    [1, 2, 3].map((n) => calculateTotal(cartOf(...[A, B, C].slice(0, n)), 'tarjeta')),
    [43000, 70000, 86000],
  );
  assert.deepEqual(
    [1, 2, 3].map((n) => calculateTotal(cartOf(...[A, B, C].slice(0, n)), 'mercadopago')),
    [43000, 70000, 86000],
    'MercadoPago paga el mismo escalón que tarjeta',
  );
  assert.deepEqual(
    [1, 2, 3].map((n) => calculateTotal(cartOf(...[A, B, C].slice(0, n)), 'cbu')),
    [38000, 63000, 76000],
  );
  // 3 x 2: llevando 3 se ahorra exactamente un perfume en ambos medios.
  assert.equal(calculateTotal(cartOf(A, B, C), 'tarjeta'), 2 * PRICING.unitPrice);
  assert.equal(calculateTotal(cartOf(A, B, C), 'cbu'), 2 * PRICING.cbuUnitPrice);
  assert.equal(calculateTotal([]), 0);
});

test('el descuento por cantidad depende del medio y el subtotal lo explica', () => {
  assert.equal(discountFor(1), 0);
  assert.equal(discountFor(2), 16000);
  assert.equal(discountFor(3), 43000);
  assert.equal(discountFor(2, 'cbu'), 13000);
  assert.equal(discountFor(3, 'cbu'), 38000);

  const cart = cartOf(A, B, C);
  assert.equal(calculateSubtotal(cart, 'tarjeta'), 129000);
  assert.equal(calculateSubtotal(cart, 'cbu'), 114000);
  assert.equal(cbuSavingsFor(cart, 'cbu'), 15000);
  assert.equal(cbuSavingsFor(cart, 'tarjeta'), 0);
  // subtotal tarjeta menos ahorro CBU menos descuento CBU = total CBU
  assert.equal(
    calculateSubtotal(cart, 'tarjeta') - cbuSavingsFor(cart, 'cbu') - discountFor(3, 'cbu'),
    calculateTotal(cart, 'cbu'),
  );
  assert.equal(describeCart(cart, 'cbu')[0].price, 38000);
  assert.equal(PRICING.maxItems, 3);
});

test('mismos métodos de pago que previo pago y rutas propias', () => {
  assert.deepEqual(PAYMENT_METHODS.map((m) => m.value), ['tarjeta', 'mercadopago', 'cbu']);
  assert.equal(PRODUCT_KIND, 'perfume-privada');
  assert.equal(THANK_YOU_ROUTE, '/gracias-perfumes-privada');
  assert.equal(CBU_ROUTE, '/transferenciacbu-perfumes-privada');
  assert.equal(getThankYouRoute(), THANK_YOU_ROUTE);
  assert.equal(getCbuRoute(), CBU_ROUTE);
});

test('la landing destaca el 3 x 2', () => {
  const source = readFileSync(
    new URL('../src/components/PerfumesPrivadaLanding.js', import.meta.url),
    'utf8',
  );
  assert.match(source, /3 x 2/, 'la promo de 3 tiene que mostrarse como 3 x 2');
  // El desglose tiene que mostrar la cuenta de cada descuento, no solo el monto.
  assert.match(source, /Promo 3 x 2: te ahorrás 1 perfume/);
  assert.match(source, /pagás 2 de 3/);
  assert.match(source, /Por transferencia cada uno baja de/);
});
