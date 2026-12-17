// Liste sayfalarından hangileri site haritasına girmez? astro.config.mjs (sitemap filter) kullanır.
//
// 17.12.2026 (sahibinin kararı): sitemap-pages'teki 539 adresin 432'si kategori ve konu sayfalamasıydı. Bu sayfalar
// Google'ın gözünde içi boş listelerdir. Kategori ve konunun 2. ve sonraki sayfaları (iki dilde) haritadan çıkar;
// sayfalar sitede ve okura açık kalır (noindex yok). Ana kategori ve konu sayfaları haritada kalır.
// Geri almak için bu fonksiyonu false döndür.

const SAYFALAMA = /^\/(tr\/(kategori|konu)|en\/(category|topic))\/[^/]+\/\d+\/$/;

/** @param {string} yol URL yolu, ör. "/en/category/economy/2/" */
export const haritadanCikanListe = (yol) => SAYFALAMA.test(yol);
