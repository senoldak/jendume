import test from 'node:test';
import assert from 'node:assert/strict';
import { AJANLAR, adimlar, insanOkumadi, kartMetinleri, olguSatiri, uretimTuru } from './ajanlar.mjs';
import { diziKartMetni } from './yapayzeka-notu.mjs';

const medya = { category: 'bilim', kaynakIzi: 'v1.x', kaynaklar: [] };
const resmi = { category: 'yapay-zeka', kaynakIzi: 'v1.x', kaynaklar: [{ ad: 'Avrupa Komisyonu', url: 'https://example.eu' }], haberDegeri: 82 };
const sahip = { category: 'bilim', yaziTuru: 'analiz', uretim: 'yazi-isleri', kaynaklar: [] };

test('uretimTuru: sahip > zincir > resmî > medya; bülten ve bilinmeyen kart almaz', () => {
  assert.equal(uretimTuru(sahip), 'sahip');
  assert.equal(uretimTuru({ category: 'bilim', uretim: 'yazi-isleri', kaynaklar: [] }), 'zincir');
  assert.equal(uretimTuru(resmi), 'bot-resmi');
  assert.equal(uretimTuru(medya), 'bot-medya');
  assert.equal(uretimTuru({ category: 'gunluk-bulten', kaynakIzi: 'x' }), null);
  assert.equal(uretimTuru({ category: 'bilim', kaynaklar: [] }), null);
  assert.equal(adimlar({ category: 'bilim', kaynaklar: [] }), null);
});

test('adımlar: her ajan kayıtlı, sahip yazısında ilk adım insan', () => {
  for (const v of [sahip, resmi, medya, { category: 'bilim', uretim: 'yazi-isleri', kaynaklar: [] }]) {
    for (const a of adimlar(v)) {
      assert.ok(AJANLAR[a.id], a.id);
      assert.ok(a.metin.tr && a.metin.en);
    }
  }
  assert.equal(AJANLAR[adimlar(sahip)[0].id].yz, false);
  assert.equal(adimlar(medya).length, 7);
});

test('haber değeri yalnız kayıtlıysa söylenir', () => {
  assert.match(adimlar(resmi)[1].metin.tr, /100 üzerinden 82 puan/);
  assert.doesNotMatch(adimlar(medya)[1].metin.tr, /\d+ olarak/);
  assert.deepEqual(olguSatiri(resmi, 'tr'), ['Resmî kaynaktan', 'Haber değeri 82/100']);
  assert.deepEqual(olguSatiri(medya, 'en'), ['From news outlets']);
  assert.match(adimlar(resmi)[0].metin.tr, /Avrupa Komisyonu/);
});

test('kart metinleri: bot haberi insan okumadı, sahip yazısı okundu; ajanların insan olmadığı yazılı', () => {
  assert.equal(insanOkumadi(medya), true);
  assert.equal(insanOkumadi(sahip), false);
  assert.match(kartMetinleri(medya, 'tr').kisa, /^Yedi yapay zekâ ajanı/);
  assert.match(kartMetinleri(medya, 'tr').not, /insan değil/);
  assert.match(kartMetinleri(medya, 'en').not, /not people/);
  assert.equal(kartMetinleri(sahip, 'tr').not, 'Cem ve Mina otomatik adımların adıdır, insan değildir.');
});

test('kaynak adı olan haberde kart kaynağı adıyla ve sayısıyla söyler', () => {
  const bir = { ...medya, kaynakAdlari: [{ ad: 'Örnek Yayın', url: 'https://ornek.example/a' }] };
  assert.match(adimlar(bir)[0].metin.tr, /^Haberi Örnek Yayın haberinde buldu\.$/);
  assert.deepEqual(olguSatiri(bir, 'tr'), ['1 kaynak']);
  const iki = { ...medya, kaynakAdlari: [{ ad: 'A', url: 'https://a.example/x' }, { ad: 'B', url: 'https://b.example/y' }] };
  assert.match(adimlar(iki)[0].metin.en, /reports by 2 outlets/);
  assert.deepEqual(olguSatiri(iki, 'en'), ['2 sources']);
});

test('uretimTuru: dizi zinciri (analiz olsa da) zincir; elle yazılmış dizi yazısı sahip kalır', () => {
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  assert.equal(uretimTuru({ category: 'bilim', yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D, kaynaklar: [] }), 'zincir');
  assert.equal(uretimTuru({ category: 'bilim', yaziTuru: 'analiz', dizi: D, kaynaklar: [] }), 'sahip');
});

test('kartMetinleri: dizi zincirinde açıklama onaylı dizi metni; elle yazılmış dizi yazısında değişmez', () => {
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  const dz = { category: 'bilim', yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D, kaynaklar: [] };
  assert.equal(kartMetinleri(dz, 'tr').aciklama, diziKartMetni('tr'));
  assert.equal(kartMetinleri(dz, 'en').aciklama, diziKartMetni('en'));
  const duz = { category: 'bilim', uretim: 'yazi-isleri', kaynaklar: [] };
  assert.notEqual(kartMetinleri(duz, 'tr').aciklama, diziKartMetni('tr'));
});

test('dizi zinciri: adımlar dizi hattının sırasını izler, konu adımı yok, son adım Şenol Dak onayıyla biter', () => {
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  for (const dz of [{ category: 'bilim', uretim: 'yazi-isleri', dizi: D, kaynaklar: [] }, { category: 'bilim', yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D, kaynaklar: [] }]) {
    const a = adimlar(dz);
    // araştırma, yazım, doğrulama, grafik, redaksiyon, dil, son okuma, kör değerlendirme, son doğrulama, hukuk, müdür.
    assert.deepEqual(a.map((x) => x.id), ['ece', 'can', 'nil', 'umut', 'defne', 'bora', 'elif', 'kaan', 'nil', 'ipek', 'su']);
    assert.ok(a.every((x) => AJANLAR[x.id]?.yz));
    assert.match(a.at(-1).metin.tr, /Şenol Dak yazıyı okuyup yayına onayladı.$/);
    assert.match(a.at(-1).metin.en, /Şenol Dak read the piece and approved it for publication.$/);
    assert.doesNotMatch(a.map((x) => x.metin.tr).join(' '), /resmî kaynak|resmî veri|konuyu|bakış açısını/i);
    assert.doesNotMatch(a.map((x) => x.metin.en).join(' '), /official source|official data|topic|angle/i);
    assert.equal(a.some((x) => x.id === 'deniz'), false);
    // Aynı ajan iki adımda (doğrulama, son doğrulama) olsa da kartın ad listesi ve sayısı tekildir.
    assert.equal(kartMetinleri(dz, 'tr').not, 'Aşağıdaki on ad, JEN DUME yayın odasındaki otomatik adımların adıdır, insan değildir.');
  }
});

test('dizi olmayan zincir yazısının adımları değişmez', () => {
  const duz = adimlar({ category: 'bilim', uretim: 'yazi-isleri', kaynaklar: [] });
  assert.deepEqual(duz.map((x) => x.id), ['deniz', 'ece', 'can', 'nil', 'defne', 'umut', 'bora', 'ipek', 'tuna', 'su']);
  assert.deepEqual(duz.map((x) => x.metin.tr), [
    'Konuyu ve bakış açısını seçti.',
    'Rakamları ve belgeleri resmî kaynaklardan topladı.',
    'Taslağı yazdı.',
    'Rakamları ve alıntıları kaynaklarla karşılaştırdı.',
    'Metni sıkılaştırdı.',
    'Grafikleri hazırladı.',
    'Dili gözden geçirdi.',
    'Hukuki riski değerlendirdi.',
    'Kapak görselini çizdi.',
    'Yazıyı yayına hazırladı.',
  ]);
  assert.deepEqual(duz.map((x) => x.metin.en), [
    'Chose the topic and angle.',
    'Gathered figures and documents from official sources.',
    'Wrote the draft.',
    'Checked figures and quotes against the sources.',
    'Tightened the text.',
    'Made the charts.',
    'Reviewed the language.',
    'Assessed legal risk.',
    'Drew the cover image.',
    'Prepared the piece for publication.',
  ]);
  // Elle yazılmış dizi yazısı (uretim yazi-isleri değil) sahip kartında kalır.
  assert.deepEqual(adimlar({ category: 'bilim', yaziTuru: 'analiz', dizi: { kimlik: 'a', ad: 'Abc', sira: 1 }, kaynaklar: [] }).map((x) => x.id), ['senol', 'cem', 'mina']);
});

test('olguSatiri: dizi zincirinde rapora dayanır, dizi olmayan zincirde değişmez', () => {
  const dz = { category: 'bilim', uretim: 'yazi-isleri', dizi: { kimlik: 'a', ad: 'Abc', sira: 1 }, kaynaklar: [] };
  assert.deepEqual(olguSatiri(dz, 'tr'), ['Rakamlar raporun sayfalarından']);
  assert.deepEqual(olguSatiri(dz, 'en'), ['Figures from the report’s pages']);
  const duz = { category: 'bilim', uretim: 'yazi-isleri', kaynaklar: [] };
  assert.deepEqual(olguSatiri(duz, 'tr'), ['Rakamlar resmî kaynaklardan']);
  assert.deepEqual(olguSatiri(duz, 'en'), ['Figures from official sources']);
  const hepsi = [...olguSatiri(dz, 'tr'), ...olguSatiri(dz, 'en'), ...['tr', 'en'].map((d) => kartMetinleri(dz, d).kisa + kartMetinleri(dz, d).aciklama + kartMetinleri(dz, d).not)].join(' ');
  assert.doesNotMatch(hepsi, /resmî kaynak|resmî veri|official source|official data|konu|topic/i);
});

test('dizi + ajan: kart yok (adım listesi yok), yani sayfada tek düz not; zincir ve öteki türler değişmez', () => {
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  for (const yaziTuru of ['analiz', 'haber']) {
    const aj = { category: 'ekonomi', yaziTuru, uretim: 'ajan', dizi: D, kaynaklar: [] };
    assert.equal(uretimTuru(aj), 'dizi-ajan');
    assert.equal(adimlar(aj), null);
    assert.deepEqual(olguSatiri(aj, 'tr'), []);
    assert.equal(insanOkumadi(aj), false);
  }
  assert.equal(uretimTuru({ category: 'bilim', uretim: 'yazi-isleri', dizi: D, kaynaklar: [] }), 'zincir');
  assert.equal(adimlar({ category: 'bilim', uretim: 'yazi-isleri', dizi: D, kaynaklar: [] }).length, 11);
  // dizisiz ajan yazısı bugünkü yolda kalır
  assert.equal(uretimTuru({ category: 'bilim', yaziTuru: 'analiz', uretim: 'ajan', kaynaklar: [] }), 'sahip');
  assert.equal(uretimTuru({ category: 'bilim', uretim: 'ajan', kaynaklar: [] }), null);
});
