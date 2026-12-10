/**
 * Catálogo de la página PRIVADA de perfumes (se llega solo por link de email).
 *
 * Clona el flujo de previo pago (tarjeta / MercadoPago / transferencia y envío
 * a todo el país), pero el catálogo es otro: los 23 de contrarreembolso más
 * los 17 nuevos del Excel `Perfumes_para_la_web.xlsx` (hoja "Subir 20"), sin
 * duplicar Cher Dieciocho, Eclaire ni La Vie Est Belle L'Elixir, que ya
 * estaban y solo se les actualizó la ficha.
 *
 * Precios: los de contrarreembolso (1 × $40.000, 2 × $65.000, 3 × $80.000)
 * con un 8% adicional, redondeado para abajo al mil: $43.000 / $70.000 /
 * $86.000 con tarjeta o MercadoPago y $38.000 / $63.000 / $76.000 por
 * transferencia. Todos los perfumes valen lo mismo, así que el precio es por
 * escalón de cantidad y no por producto. Llevando 3 se ahorra exactamente un
 * perfume (3 x 2): el descuento por cantidad es igual al precio unitario.
 *
 * Las fotos viven en `public/assets/perfumes-privada/`; se generan con
 * node scripts/build-perfumes-privada-assets.mjs.
 */

export const BASE_PATH = '/2026';

const asset = (file) => `${BASE_PATH}/assets/perfumes-privada/${file}`;

export const BRAND_LOGO_SRC = `${BASE_PATH}/assets/contrareembolso/rosita-form.webp`;
export const WHATSAPP_BUTTON_SRC = `${BASE_PATH}/assets/contrareembolso/enviarwsp.png`;

/** Mismos webhooks que previo pago: el ruteo lo separa el PRODUCT_KIND. */
export const ORDER_WEBHOOK_URL =
  'https://sswebhookss.odontolab.co/webhook/c3250966-f88a-4734-828d-2f867e5714f0';
export const PAYMENT_LINK_WEBHOOK_URL =
  'https://sswebhookss.odontolab.co/webhook/addaa0c8-96b1-4d63-b2c0-991d6be3de30';
export const WHATSAPP_CONFIRM_PHONE = '5491127595502';

/** Ruteo en n8n: separa perfumes-privada de perfumes-previopago. */
export const PRODUCT_KIND = 'perfume-privada';

export const PRICING = {
  maxItems: 3,
  /** Precio por perfume con tarjeta o saldo MercadoPago. */
  unitPrice: 43000,
  /** Precio por perfume por transferencia, antes del descuento por cantidad. */
  cbuUnitPrice: 38000,
  /** Total del escalón con tarjeta o MercadoPago. */
  tierPrices: { 1: 43000, 2: 70000, 3: 86000 },
  /** Total del escalón por transferencia. */
  tierPricesCbu: { 1: 38000, 2: 63000, 3: 76000 },
  /** Descuento por cantidad con tarjeta o MercadoPago (unitario menos escalón). */
  cartDiscounts: { 2: 16000, 3: 43000 },
  /** Descuento por cantidad por transferencia (unitario menos escalón CBU). */
  cartDiscountsCbu: { 2: 13000, 3: 38000 },
};

export const GENDERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'femenino', label: 'Femenino' },
  { id: 'masculino', label: 'Masculino' },
  { id: 'unisex', label: 'Unisex' },
];

export const FAMILIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'citricos', label: 'Cítricos y Frescos' },
  { id: 'florales', label: 'Florales y Románticos' },
  { id: 'dulces', label: 'Dulces y Gourmand' },
  { id: 'tropicales', label: 'Tropicales y Afrutados' },
  { id: 'aromaticos', label: 'Aromáticos y Fougère' },
  { id: 'amaderados', label: 'Amaderados y Especiados' },
  { id: 'ambarados', label: 'Ambarados e Intensos' },
];

export const GENDER_LABEL = {
  femenino: 'Femenino',
  masculino: 'Masculino',
  unisex: 'Unisex',
};

export const FAMILY_LABEL = Object.fromEntries(
  FAMILIES.filter((f) => f.id !== 'todos').map((f) => [f.id, f.label]),
);

export const PAGE_COPY = {
  title: 'Encontrá tu perfume',
  lede: 'Para mujer, hombre y unisex. Envío gratis a todo el país.',
  paymentRibbon: 'Tarjeta, MercadoPago o transferencia',
  shippingNote: 'Envío gratis a todo el país',
  checkoutTitle: 'Casi listos. Completá tus datos',
  paymentLegend:
    'Elegí cómo querés pagar. Con tarjeta o saldo MercadoPago te redirigimos al link de pago seguro. ' +
    'Si elegís transferencia te mostramos los datos bancarios con el 10% de descuento ya aplicado.',
  reviewCommitment:
    'Verificá que tus datos y perfumes estén correctos antes de continuar. Tu pedido queda registrado con el medio de pago elegido.',
  freeShippingReminder: 'Recordá: envío gratis a todo el país. Transferencia bancaria con 10% OFF.',
  // Igual que en previo pago el pago ya está hecho: la fecha se coordina por WhatsApp.
  deliveryLegend:
    'ENVÍO: apenas confirmemos tu pedido te escribimos por WhatsApp para coordinar día y horario ' +
    'de entrega. El envío es gratis a todo el país.',
};

export const PAYMENT_METHODS = [
  {
    value: 'tarjeta',
    label: '💳 Tarjeta de crédito o débito',
    helper: 'Hasta 3 cuotas sin interés. Te redirigimos al link de pago seguro.',
  },
  {
    value: 'mercadopago',
    label: '💲 Saldo en cuenta MercadoPago',
    helper: 'Abonás con tu saldo y te llevamos al link de pago seguro.',
  },
  {
    value: 'cbu',
    label: '🏦 Transferencia bancaria',
    helper: '10% de descuento. Te mostramos el CBU y el alias para enviar el comprobante.',
  },
];

export const PROVINCES = [
  'Buenos Aires',
  'Capital Federal',
  'Catamarca',
  'Chaco',
  'Chubut',
  'Córdoba',
  'Corrientes',
  'Entre Ríos',
  'Formosa',
  'Jujuy',
  'La Pampa',
  'La Rioja',
  'Mendoza',
  'Misiones',
  'Neuquén',
  'Río Negro',
  'Salta',
  'San Juan',
  'San Luis',
  'Santa Cruz',
  'Santa Fe',
  'Santiago del Estero',
  'Tucumán',
];

export const BANK_DETAILS = {
  bank: 'Banco Santander',
  cbu: '0720570588000035387718',
  alias: 'RROCOCO.S',
  holder: 'Baustian Roxana',
};

/** Rutas de las páginas finales de esta página. */
export const THANK_YOU_ROUTE = '/gracias-perfumes-privada';
export const CBU_ROUTE = '/transferenciacbu-perfumes-privada';

const makeProduct = ({ family, ...product }) => ({
  ...product,
  family,
  familyLabel: FAMILY_LABEL[family],
  similar: null,
  presentation: 'Extrait de Parfum 60 ml',
  /** Costo de compra de un frasco 60 ml, igual que en contrarreembolso. No se muestra. */
  cost: 9000,
  price: PRICING.unitPrice,
  cbuPrice: PRICING.cbuUnitPrice,
  images: [asset(`${product.id}.webp`)],
});

export const PRODUCTS = [
  // --- Los 23 que ya estaban en contrarreembolso (3 con ficha actualizada) ---
  makeProduct({
    id: 'arabians-tonka', name: 'Arabians Tonka', brand: 'Montale', gender: 'unisex',
    family: 'ambarados',
    description: 'Dulce, avainillado y ambarado, con acordes de oud, especias cálidas, rosas, almizcle y un toque atalcado.',
  }),
  makeProduct({
    id: 'lady-million', name: 'Lady Million', brand: 'Rabanne', gender: 'femenino',
    family: 'florales',
    description: 'Floral blanco, dulce y amielado, con matices cítricos, frutales, almizclados, de pachuli y ámbar.',
  }),
  makeProduct({
    id: 'power-of-you', name: 'Power of You', brand: 'Giorgio Armani', gender: 'femenino',
    family: 'tropicales',
    description: 'Tropical, dulce y afrutado, con vainilla, cítricos, flores, notas frescas y un suave fondo ambarado.',
  }),
  makeProduct({
    id: 'cher-dieciocho', name: 'Cher Dieciocho', brand: 'María Cher', gender: 'femenino',
    family: 'dulces',
    description: 'Dulce, amielado y caramelizado, con cítricos, flores blancas, cera de abeja y pachulí.',
  }),
  makeProduct({
    id: 'vip-rose', name: '212 VIP Rosé', brand: 'Carolina Herrera', gender: 'femenino',
    family: 'florales',
    description: 'Floral, afrutado y almizclado, con rosas, notas amaderadas y un delicado toque atalcado.',
  }),
  makeProduct({
    id: 'yara', name: 'Yara', brand: 'Lattafa', gender: 'femenino',
    family: 'tropicales',
    description: 'Dulce, avainillado y frutal, con acordes tropicales, almizcle, flores, cítricos y un toque atalcado.',
  }),
  makeProduct({
    id: 'la-bomba', name: 'La Bomba', brand: 'Carolina Herrera', gender: 'femenino',
    family: 'tropicales',
    description: 'Floral tropical, afrutado y avainillado, con una salida fresca y un fondo suave de pachuli.',
  }),
  makeProduct({
    id: 'eclaire', name: 'Eclaire', brand: 'Lattafa', gender: 'femenino',
    family: 'dulces',
    description: 'Gourmand, dulce y cremoso, con vainilla, caramelo, miel y un toque atalcado.',
  }),
  makeProduct({
    id: 'black-xs', name: 'Black XS', brand: 'Rabanne', gender: 'femenino',
    family: 'amaderados',
    description: 'Cálido, especiado y dulce, con cacao, vainilla, frutas, rosas, pachuli y acordes amaderados.',
  }),
  makeProduct({
    id: 'mandaryn-elixir', name: 'Odyssey Mandaryn Elixir', brand: 'Armaf', gender: 'unisex',
    family: 'aromaticos',
    description: 'Cítrico, dulce y aromático, con vainilla, caramelo, ámbar, lavanda y cálidas especias.',
  }),
  makeProduct({
    id: 'odyssey-mandarin', name: 'Odyssey Mandarin', brand: 'Armaf', gender: 'unisex',
    family: 'citricos',
    description: 'Cítrico, dulce y aromático, con caramelo, ámbar, vainilla y un fondo amaderado.',
  }),
  makeProduct({
    id: 'bombshell-nights', name: 'Bombshell Nights', brand: "Victoria's Secret", gender: 'femenino',
    family: 'tropicales',
    description: 'Dulce, floral y afrutado, con un fondo ambarado y almizclado.',
  }),
  makeProduct({
    id: 'scandal', name: 'Scandal', brand: 'Jean Paul Gaultier', gender: 'femenino',
    family: 'dulces',
    description: 'Dulce y amielado, con flores blancas, caramelo, cítricos, cera de abeja, pachuli y maderas.',
  }),
  makeProduct({
    id: 'erba-pura', name: 'Erba Pura', brand: 'Xerjoff', gender: 'unisex',
    family: 'tropicales',
    description: 'Frutal, dulce y fresco, con cítricos, vainilla, ámbar, almizcle y un suave toque atalcado.',
  }),
  makeProduct({
    id: 'ange-ou-demon', name: 'Ange ou Demon', brand: 'Givenchy', gender: 'femenino',
    family: 'amaderados',
    description: 'Avainillado y dulce, con flores blancas, especias cálidas, maderas, notas aromáticas y un fondo balsámico.',
  }),
  makeProduct({
    id: 'born-in-roma-purple', name: 'Born in Roma Purple Melancholia', brand: 'Valentino', gender: 'femenino',
    family: 'florales',
    description: 'Frutal, floral y dulce, con vainilla y un delicado toque especiado.',
  }),
  makeProduct({
    id: 'valentino-donna-born', name: 'Valentino Donna Born in Roma', brand: 'Valentino', gender: 'femenino',
    family: 'amaderados',
    description: 'Amaderado, avainillado y afrutado, con flores blancas, almizcle, cítricos verdes y especias suaves.',
  }),
  makeProduct({
    id: 'my-way', name: 'My Way', brand: 'Giorgio Armani', gender: 'femenino',
    family: 'florales',
    description: 'Floral blanco y cítrico, con nardos, vainilla y un delicado matiz almizclado.',
  }),
  makeProduct({
    id: 'yara-variante', name: 'Yara (variante)', brand: 'Lattafa', gender: 'femenino',
    family: 'tropicales',
    description: 'Dulce, avainillado y frutal, con acordes tropicales, almizcle, flores, cítricos y un toque atalcado.',
  }),
  makeProduct({
    id: 'olympea', name: 'Olympea', brand: 'Rabanne', gender: 'femenino',
    family: 'ambarados',
    description: 'Avainillado, salado y ambarado, con matices atalcados, marinos, frescos y balsámicos.',
  }),
  makeProduct({
    id: 'la-vie-est-belle', name: "La Vie Est Belle L'Elixir", brand: 'Lancôme', gender: 'femenino',
    family: 'florales',
    description: 'Dulce y afrutado, con rosas, cítricos y un fondo ozónico y de cuero.',
  }),
  makeProduct({
    id: 'bonbon', name: 'Bonbon', brand: 'Viktor&Rolf', gender: 'femenino',
    family: 'dulces',
    description: 'Dulce y gourmand, con caramelo, cítricos y frutas, acompañado de flores blancas, ámbar, maderas y un toque atalcado.',
  }),
  makeProduct({
    id: 'fame', name: 'Fame', brand: 'Rabanne', gender: 'femenino',
    family: 'tropicales',
    description: 'Tropical, afrutado y avainillado, con un fondo amaderado, floral blanco, atalcado y terpénico sobre un corazón de ámbar.',
  }),

  // --- Los 17 nuevos del Excel (los otros 3 de la hoja ya estaban arriba) ---
  makeProduct({
    id: 'yara-elixir', name: 'Yara Elixir', brand: 'Lattafa', gender: 'femenino',
    family: 'dulces',
    description: 'Dulce y avainillado, con caramelo, flores blancas, ámbar y un fondo atalcado.',
  }),
  makeProduct({
    id: 'bharara-king', name: 'Bharara King', brand: 'Bharara', gender: 'masculino',
    family: 'citricos',
    description: 'Cítrico y afrutado, con vainilla, ámbar y un fondo dulce y atalcado.',
  }),
  makeProduct({
    id: '9-pm', name: '9 PM', brand: 'Afnan', gender: 'masculino',
    family: 'aromaticos',
    description: 'Avainillado y ámbar cálido, con canela, lavanda y frutas.',
  }),
  makeProduct({
    id: 'sauvage', name: 'Sauvage', brand: 'Dior', gender: 'masculino',
    family: 'aromaticos',
    description: 'Fresco y especiado, con cítricos, lavanda y maderas.',
  }),
  makeProduct({
    id: 'le-male', name: 'Le Male', brand: 'Jean Paul Gaultier', gender: 'masculino',
    family: 'aromaticos',
    description: 'Aromático y fresco, con lavanda, menta y vainilla.',
  }),
  makeProduct({
    id: 'imagination', name: 'Imagination', brand: 'Louis Vuitton', gender: 'masculino',
    family: 'citricos',
    description: 'Cítrico y verde, con especias suaves y fondo ambarado.',
  }),
  makeProduct({
    id: 'torino21', name: 'Torino21', brand: 'Xerjoff', gender: 'unisex',
    family: 'citricos',
    description: 'Cítrico y aromático, con notas verdes y almizcle.',
  }),
  makeProduct({
    id: 'angel-nova', name: 'Angel Nova', brand: 'Mugler', gender: 'femenino',
    family: 'tropicales',
    description: 'Afrutado y tropical, con rosas, oud y maderas.',
  }),
  makeProduct({
    id: 'jadore', name: "J'adore", brand: 'Dior', gender: 'femenino',
    family: 'florales',
    description: 'Floral blanco con nardos, frutas y un fondo acuático.',
  }),
  makeProduct({
    id: '212-sexy', name: '212 Sexy', brand: 'Carolina Herrera', gender: 'femenino',
    family: 'dulces',
    description: 'Dulce y atalcado, con caramelo, vainilla y flores.',
  }),
  makeProduct({
    id: 'good-girl', name: 'Good Girl', brand: 'Carolina Herrera', gender: 'femenino',
    family: 'amaderados',
    description: 'Dulce y floral, con cacao, vainilla y especias cálidas.',
  }),
  makeProduct({
    id: 'naxos', name: 'Naxos', brand: 'Xerjoff', gender: 'unisex',
    family: 'ambarados',
    description: 'Dulce y amielado, con tabaco, vainilla y lavanda.',
  }),
  makeProduct({
    id: 'scandal-pour-homme', name: 'Scandal Pour Homme', brand: 'Jean Paul Gaultier', gender: 'masculino',
    family: 'dulces',
    description: 'Caramelo y dulce, con cítricos, vainilla y ámbar.',
  }),
  makeProduct({
    id: 'sauvage-elixir', name: 'Sauvage Elixir', brand: 'Dior', gender: 'masculino',
    family: 'amaderados',
    description: 'Amaderado y aromático, con lavanda, canela y ámbar cálido.',
  }),
  makeProduct({
    id: 'born-in-roma-extradose', name: 'Born in Roma Extradose', brand: 'Valentino', gender: 'masculino',
    family: 'aromaticos',
    description: 'Lavanda y maderas, con especias cálidas.',
  }),
  makeProduct({
    id: 'acqua-di-gio', name: 'Acqua di Giò', brand: 'Giorgio Armani', gender: 'masculino',
    family: 'citricos',
    description: 'Cítrico y marino, con flores frescas y maderas.',
  }),
  makeProduct({
    id: 'khamrah-waha', name: 'Khamrah Waha', brand: 'Lattafa', gender: 'unisex',
    family: 'amaderados',
    description: 'Cítrico y avainillado, con especias frescas y maderas.',
  }),
];

export const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

/** Va después de PRODUCTS porque el título lleva la cantidad real. */
export const TRUST_POINTS = [
  {
    title: `${PRODUCTS.length} perfumes`,
    body: 'Inspirados en marcas que ya conocés, filtrados por aroma y género.',
  },
  {
    title: 'Pagá como quieras',
    body: 'Tarjeta en 3 cuotas, saldo MercadoPago o transferencia con 10% OFF.',
  },
  {
    title: 'Envío gratis',
    body: 'A todo el país, con confirmación por WhatsApp antes de despachar.',
  },
];

/**
 * Descuento por cantidad para una cantidad dada, según el medio de pago.
 * Sale de restarle el total del escalón al precio unitario multiplicado:
 * con tarjeta 2 lleva $16.000 y 3 lleva $43.000; por transferencia, $13.000
 * y $38.000. Asi el total cierra en $43.000/$70.000/$86.000 y
 * $38.000/$63.000/$76.000 respectivamente. Con 3 el descuento es exactamente
 * un perfume en ambos medios: se pagan 2 y se llevan 3 (3 x 2).
 */
export function discountFor(count, paymentMethod = 'tarjeta') {
  if (count <= 1) return 0;
  const capped = Math.min(count, PRICING.maxItems);
  const discounts = paymentMethod === 'cbu' ? PRICING.cartDiscountsCbu : PRICING.cartDiscounts;
  return discounts[capped] || 0;
}

/**
 * Precio de un perfume suelto según el medio de pago.
 * La transferencia lleva el 10% menos ya redondeado para abajo al mil.
 */
export function priceOf(product, paymentMethod) {
  if (!product) return 0;
  return paymentMethod === 'cbu' ? product.cbuPrice : product.price;
}

export function formatPerfumeLine(product) {
  if (!product) return '';
  return `${product.name} (${product.brand}) - ${GENDER_LABEL[product.gender] || product.gender}`;
}
