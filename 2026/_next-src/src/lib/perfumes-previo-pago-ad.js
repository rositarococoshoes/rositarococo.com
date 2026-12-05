/**
 * Detecta el perfume que menciona el nombre del anuncio de Meta.
 *
 * Convención observada: 12112026-lattafa-asad (fecha + marca + producto).
 * El prefijo de fecha no importa: se compara el final del nombre contra el
 * id de cada ficha (marca--producto) y, si no hay coincidencia exacta, se
 * buscan los tokens del nombre del producto.
 */

const NOISE = /-(copia|copy|test|prueba|video|reel|stories|story|estatico|estatica|v\d+)$/;

export function normalizeAdName(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function findAdProduct(products, adName) {
  let ad = normalizeAdName(adName);
  while (NOISE.test(ad)) ad = ad.replace(NOISE, '');
  if (!ad) return null;

  const idKey = (product) => normalizeAdName(product.id);
  const nameKey = (product) => normalizeAdName(`${product.brand}-${product.name}`);

  const exact = products.filter((product) =>
    [idKey(product), nameKey(product)].some((key) => key && (ad === key || ad.endsWith(`-${key}`))),
  );
  if (exact.length === 1) return exact[0];
  if (exact.length > 1) {
    // Si dos fichas comparten sufijo, gana la clave más larga y solo si es única.
    const ranked = exact
      .map((product) => ({
        product,
        length: Math.max(idKey(product).length, nameKey(product).length),
      }))
      .sort((a, b) => b.length - a.length);
    return ranked[0].length > ranked[1].length ? ranked[0].product : null;
  }

  const adTokens = ad.split('-');
  const brandTokens = new Set(
    products
      .flatMap((product) => normalizeAdName(product.brand).split('-'))
      .filter((token) => token.length > 2),
  );
  const adBrandTokens = adTokens.filter((token) => brandTokens.has(token));

  const candidates = products
    .map((product) => {
      const productName = normalizeAdName(product.name).split('-').filter((token) => token.length > 1);
      if (!productName.length) return null;

      let position = -1;
      for (const token of productName) {
        const next = adTokens.indexOf(token, position + 1);
        if (next === -1) return null;
        position = next;
      }

      const productBrand = normalizeAdName(product.brand).split('-');
      const brandHit = productBrand.some((token) => adTokens.includes(token));
      if (adBrandTokens.length && !brandHit) return null;

      return { product, score: productName.length * 10 + (brandHit ? 1 : 0), position };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || b.position - a.position);

  if (!candidates.length) return null;
  if (candidates[1] && candidates[1].score === candidates[0].score) return null;
  return candidates[0].product;
}
