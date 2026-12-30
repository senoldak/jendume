import test from 'node:test';
import assert from 'node:assert/strict';
import { diziKartMetni, imzaSatiri, notTuru, yapayZekaNotu } from './yapayzeka-notu.mjs';

const adres = 'https://jendume.com/tr/haber/ornek-haber/';

test('bot haberi TR: not metni ve Hata bildir bağlantısı birebir', () => {
  const n = yapayZekaNotu({ veri: {}, dil: 'tr', baslik: 'Örnek & haber', adres });
  assert.equal(n.metin, 'Bu haber yapay zekâ ile otomatik yazıldı ve otomatik denetimden geçti.');
  assert.equal(n.baglanti, 'Hata bildir →');
  const u = new URL(n.mailto);
  assert.equal(u.protocol, 'mailto:');
  assert.equal(u.pathname, 'contact@jendume.com');
  assert.equal(u.searchParams.get('subject'), 'Hata bildirimi: Örnek & haber');
  assert.equal(u.searchParams.get('body'), adres);
});

test('bot haberi EN: İngilizce not ve Error report konusu', () => {
  const n = yapayZekaNotu({ veri: { yaziTuru: 'haber' }, dil: 'en', baslik: 'A story', adres: 'https://jendume.com/en/news/a-story/' });
  assert.equal(n.metin, 'This story was written automatically with AI and checked automatically.');
  assert.equal(n.baglanti, 'Report an error →');
  assert.equal(new URL(n.mailto).searchParams.get('subject'), 'Error report: A story');
});

test('sahibin yazısı (açıklayıcı ya da referans): TR "Bu yazı nasıl hazırlandı" çevirisiz, EN çeviri satırıyla', () => {
  for (const yaziTuru of ['aciklayici', 'referans']) {
    const tr = yapayZekaNotu({ veri: { yaziTuru }, dil: 'tr', baslik: 'x', adres });
    assert.equal(tr.baslik, 'Bu yazı nasıl hazırlandı');
    assert.deepEqual(tr.satirlar!.map((s) => s.etiket), ['Yazar', 'Dil ve yapay zekâ', 'Rakamlar ve kaynaklar', 'İlkeler']);
    assert.doesNotMatch(tr.satirlar!.map((s) => s.metin).join(' '), /çevir/i);
    const en = yapayZekaNotu({ veri: { yaziTuru }, dil: 'en', baslik: 'x', adres: 'https://jendume.com/en/news/x/' });
    assert.equal(en.baslik, 'How this article was made');
    assert.deepEqual(en.satirlar!.map((s) => s.etiket), ['Author', 'Language and AI', 'Figures and sources', 'Principles']);
    assert.match(en.satirlar![1].metin, /written in Turkish and translated into English/);
    assert.match(en.satirlar![1].metin, /not used for content, angle or figures/);
  }
  assert.equal(yapayZekaNotu({ veri: {}, dil: 'tr', baslik: 'x', adres }).satirlar, null);
});

test('analiz: yöntem satırı İlkeler satırından önce (TR ve EN)', () => {
  const tr = yapayZekaNotu({ veri: { yaziTuru: 'analiz', uretim: 'yazi-isleri' }, dil: 'tr', baslik: 'x', adres });
  assert.deepEqual(tr.satirlar!.map((s) => s.etiket), ['Yazar', 'Dil ve yapay zekâ', 'Rakamlar ve kaynaklar', 'Yöntem', 'İlkeler']);
  const en = yapayZekaNotu({ veri: { yaziTuru: 'analiz' }, dil: 'en', baslik: 'x', adres });
  assert.equal(en.satirlar![3].etiket, 'Method');
});

test('notlarda "Sorumlu" kelimesi geçmez', () => {
  for (const dil of ['tr', 'en']) for (const veri of [{}, { yaziTuru: 'aciklayici' }, { yaziTuru: 'analiz' }]) {
    const n = yapayZekaNotu({ veri, dil, baslik: 'x', adres });
    const satirlar = (n.satirlar ?? []).map((s) => s.metin).join(' ');
    assert.doesNotMatch(`${n.metin} ${n.baglanti} ${satirlar}`, /sorumlu|ansvarlig|responsible/i);
  }
});

test('yazı işleri zinciri (uretim yazi-isleri): sahibin olmayan yazı TR ve EN zincir notu; imzalı yazı zincirden gelse de sahip', () => {
  const tr = 'Bu yazı yapay zekâ araçlarıyla yazıldı. Rakamlar ve alıntılar resmî kaynaklarla karşılaştırıldı; yazı yayından önce editör tarafından okunup onaylandı.';
  const en = 'This article was written with AI tools. Figures and quotes were checked against official sources, and an editor read and approved it before publication.';
  const veri = { yaziTuru: 'haber', uretim: 'yazi-isleri' };
  const n = yapayZekaNotu({ veri, dil: 'tr', baslik: 'Örnek & yazı', adres });
  assert.equal(n.metin, tr);
  assert.equal(n.satirlar, null);
  assert.equal(n.baglanti, 'Hata bildir →');
  assert.equal(n.mailto, yapayZekaNotu({ veri: {}, dil: 'tr', baslik: 'Örnek & yazı', adres }).mailto);
  const e = yapayZekaNotu({ veri, dil: 'en', baslik: 'x', adres: 'https://jendume.com/en/news/x/' });
  assert.equal(e.metin, en);
  assert.equal(e.baglanti, 'Report an error →');
  for (const yaziTuru of ['aciklayici', 'referans', 'analiz']) {
    assert.notEqual(yapayZekaNotu({ veri: { yaziTuru, uretim: 'yazi-isleri' }, dil: 'tr', baslik: 'x', adres }).satirlar, null);
  }
});

test('dizi zinciri: TR ve EN dizi kartı birebir, imza satırı, satır yok', () => {
  const D = { kimlik: 'isin-gelecegi', ad: 'İşlerin Geleceği', sira: 1, toplam: 10 };
  const veri = { yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D };
  const tr = yapayZekaNotu({ veri, dil: 'tr', baslik: 'x', adres });
  assert.equal(tr.metin, 'Yazıyı yazı işleri zincirinin yapay zekâ ajanları hazırladı; rakamlar rapordaki sayfalarına karşı denetlendi; Şenol Dak okuyup yayına onayladı.');
  assert.equal(tr.satirlar, null);
  const en = yapayZekaNotu({ veri, dil: 'en', baslik: 'x', adres });
  assert.equal(en.metin, 'This article was prepared by the AI agents of our editorial chain; its figures were checked against the pages of the report; Şenol Dak read it and approved it for publication.');
  assert.equal(en.satirlar, null);
  assert.equal(diziKartMetni('tr'), tr.metin);
  assert.equal(diziKartMetni('en'), en.metin);
  assert.equal(imzaSatiri(veri, 'tr'), 'Editör: Şenol Dak');
  assert.equal(imzaSatiri(veri, 'en'), 'Editor: Şenol Dak');
});

test('notTuru: dizi kuralı sahip kartından önce; elle yazılmış dizi (uretim yok) bugünkü kartı korur', () => {
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  assert.equal(notTuru({ yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D }), 'dizi');
  assert.equal(notTuru({ yaziTuru: 'analiz', dizi: D }), 'sahip');
  assert.equal(notTuru({ yaziTuru: 'haber', dizi: D }), 'bot');
  assert.equal(notTuru({ yaziTuru: 'analiz', uretim: 'yazi-isleri' }), 'sahip');
  assert.equal(imzaSatiri({ yaziTuru: 'analiz', dizi: D }, 'tr'), null);
  assert.equal(imzaSatiri({}, 'en'), null);
});

test('dizi + ajan: not türü dizi-ajan, TR ve EN metin birebir, satır yok, imza satırı editör', () => {
  const D = { kimlik: 'isin-gelecegi-2027', ad: 'İşlerin Geleceği 2027', sira: 1, toplam: 5 };
  for (const yaziTuru of ['analiz', 'haber']) {
    const veri = { yaziTuru, uretim: 'ajan', dizi: D };
    assert.equal(notTuru(veri), 'dizi-ajan');
    const tr = yapayZekaNotu({ veri, dil: 'tr', baslik: 'x', adres });
    assert.equal(tr.metin, 'Yazıyı yapay zekâ ajanları hazırladı; rakamlar rapordaki sayfalarına karşı denetlendi; Şenol Dak okuyup yayına onayladı.');
    assert.equal(tr.satirlar, null);
    const en = yapayZekaNotu({ veri, dil: 'en', baslik: 'x', adres });
    assert.equal(en.metin, 'This article was prepared by AI agents; its figures were checked against the pages of the report; Şenol Dak read it and approved it for publication.');
    assert.equal(en.satirlar, null);
    assert.equal(imzaSatiri(veri, 'tr'), 'Editör: Şenol Dak');
    assert.equal(imzaSatiri(veri, 'en'), 'Editor: Şenol Dak');
  }
  // Zincir metni ayrı kalır.
  assert.notEqual(yapayZekaNotu({ veri: { uretim: 'ajan', dizi: D }, dil: 'tr', baslik: 'x', adres }).metin, diziKartMetni('tr'));
});

test('ajan: dizi yoksa ya da zincir dizisinde mevcut sıra değişmez', () => {
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  assert.equal(notTuru({ yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D }), 'dizi');
  assert.equal(notTuru({ yaziTuru: 'analiz', dizi: D }), 'sahip');
  assert.equal(notTuru({ yaziTuru: 'haber', dizi: D }), 'bot');
  assert.equal(notTuru({ yaziTuru: 'haber', uretim: 'ajan' }), 'bot');
  assert.equal(notTuru({ yaziTuru: 'analiz', uretim: 'ajan' }), 'sahip');
  assert.equal(imzaSatiri({ yaziTuru: 'analiz', uretim: 'ajan' }, 'tr'), null);
  assert.equal(imzaSatiri({ yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D }, 'tr'), 'Editör: Şenol Dak');
});
