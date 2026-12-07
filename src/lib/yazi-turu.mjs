// Yazı türü: düz haber, açıklayıcı yazı, referans yazısı ya da analiz (yazı işleri zinciri; Analiz bölümü). Şema
// (src/content.config.ts) bu diziyi kullanır; değerler tek yerde durur.
// Görünümde analizin karşılığı var (etiket, Analiz bölümü, AnalysisNewsArticle); öteki türlerin henüz yok.
export const YAZI_TURLERI = Object.freeze(['haber', 'aciklayici', 'referans', 'analiz']);
export const VARSAYILAN_YAZI_TURU = 'haber';

export function aciklayiciMi(veri) {
  const tur = veri?.yaziTuru;
  return tur === 'aciklayici' || tur === 'referans';
}

// Analiz yazısı: aciklayiciMi'den ayrıdır (analiz açıklayıcı sayılmaz).
export function analizMi(veri) {
  return veri?.yaziTuru === 'analiz';
}

// Yazarı kişi (Şenol Dak) olarak gösterilecek yazı: analiz ve açıklayıcı/referans (sahibinin kararı, 24 Ekim 2026).
// Bot haberleri, bültenler ve derlemeler site adıyla çıkar. Sitede köşe yazısı türü yok; olursa buraya eklenir.
export function kisiYazariMi(veri) {
  return analizMi(veri) || aciklayiciMi(veri);
}

// Yazı işleri zincirinin yazdığı rapor dizisi bölümü: `dizi` alanı var ve uretim yazi-isleri. Elle yazılmış dizi
// yazısı (uretim yok) bunun dışındadır ve bugünkü kartını korur. Sahip kartından (kisiYazariMi) önce bakılır.
export function diziZinciriMi(veri) {
  return !!veri?.dizi && veri?.uretim === 'yazi-isleri';
}

// Çalışma oturumundaki yapay zekâ ajanlarının yazdığı rapor dizisi bölümü: `dizi` var ve uretim ajan. Zincir çalışmadığı
// için kendi kartını alır; yazarlıkta zincirin dizi bölümüyle aynıdır. `dizi`siz ajan yazısı bunun dışındadır.
export function diziAjanMi(veri) {
  return !!veri?.dizi && veri?.uretim === 'ajan';
}

// Yazarlık: 'kisi' (Şenol Dak yazar), 'dizi' (zincirin ya da ajanların dizi bölümü: yazar kuruluş, Şenol Dak yalnız editör), 'kurulus'.
// JSON-LD author/editor ve <meta name="author"> buna bakar.
export function yazarTuru(veri) {
  if (diziZinciriMi(veri) || diziAjanMi(veri)) return 'dizi';
  return kisiYazariMi(veri) ? 'kisi' : 'kurulus';
}
