import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sorgu, lesSonuclar, TURLER, PENCERE_GUN } from './eurlex.mjs';

// SPARQL JSON yanıtı (publications.europa.eu/webapi/rdf/sparql, 10 Aralık 2026 yoklamasının biçimi).
const TUR = (t) => `http://publications.europa.eu/resource/authority/resource-type/${t}`;
const satir = (celex, tur, baslik, girdi) => ({
  celex: { type: 'literal', value: celex },
  tur: { type: 'uri', value: TUR(tur) },
  baslik: { type: 'literal', 'xml:lang': 'en', value: baslik },
  girdi: { type: 'typed-literal', value: girdi },
});
const yanit = (...rows) => ({ head: { vars: ['celex', 'tur', 'baslik', 'girdi'] }, results: { bindings: rows } });

const R2487 = satir('32026R2487', 'REG_IMPL', 'Commission Implementing Regulation (EU) 2026/2487 of 10 November 2026 laying down rules for the application of Regulation (EU) 2024/1689', '2026-11-11T02:40:17.746+01:00');
const XC = satir('52026XC06005', 'NOTICE', 'Communication from the Commission – Guidelines on the implementation of the transparency obligations for certain AI systems', '2026-11-12T02:38:24.935+01:00');

test('sonuçlar okunur, yeniden eskiye', () => {
  const k = lesSonuclar(yanit(R2487, XC));
  assert.deepEqual(k.map((x) => x.celex), ['52026XC06005', '32026R2487']);
  assert.deepEqual(k[1], { celex: '32026R2487', tur: 'REG_IMPL', baslik: R2487.baslik.value, girdi: '2026-11-11T02:40:17.746+01:00', belgeTarihi: undefined });
});

test('tür süzgeci', () => {
  const gurultu = ['RECRUIT', 'SWD', 'CONS_TEXT', 'OWNINI_RES', 'RES_LEGIS', 'OPIN', 'INFO_JUDICIAL', 'CORRIGENDUM']
    .map((t, i) => satir(`5202600${i}`, t, 'artificial intelligence', '2026-11-20T00:00:00+01:00'));
  assert.deepEqual(lesSonuclar(yanit(...gurultu)), []);
  for (const t of ['REG', 'REG_IMPL', 'REG_DEL', 'DIR', 'DEC_IMPL', 'NOTICE', 'COMMUNIC', 'PROP_REG', 'CONCL', 'WARN']) assert.ok(TURLER.has(t), t);
});

test('CELEX tekilleşir', () => {
  const ikinci = { ...R2487, tur: { type: 'uri', value: TUR('REG') } };
  assert.equal(lesSonuclar(yanit(R2487, ikinci)).length, 1);
});

test('düzeltme elenir', () => {
  assert.deepEqual(lesSonuclar(yanit(satir('52026DC0288R(01)', 'COMMUNIC', 'x', '2026-11-03T18:50:27+01:00'))), []);
});

test('birleşme bildirimi elenir', () => {
  assert.deepEqual(lesSonuclar(yanit(satir('52026M12581(01)', 'NOTICE', 'Non-opposition to a notified concentration', '2026-11-18T07:33:17+01:00'))), []);
});

test('bozuk yanıt fırlatır', () => {
  assert.throws(() => lesSonuclar({}));
  assert.throws(() => lesSonuclar({ head: {}, results: {} }));
  assert.throws(() => lesSonuclar(null));
});

test('sorgu tarih ve kavramı taşır', () => {
  const q = sorgu('2026-12-03');
  assert.match(q, /"2026-12-03T00:00:00"\^\^xsd:dateTime/);
  assert.match(q, /eurovoc\.europa\.eu\/3030/);
  assert.match(q, /2024\/1689/);
  assert.equal(PENCERE_GUN, 7);
});

// ── Görev 2: belge metni ve öğeler ──────────────────────────────────────
import { belgeMetni, eurlexOgeleri, EN_COK_BELGE } from './eurlex.mjs';

// Resmî Gazete biçimi (32026R2487) ve Komisyon belgesi biçimi (52026DC0770), kısaltılmış.
const OJ_HTML = `<html><body><p class="oj-hd-ti">Official Journal of the European Union</p><p class="oj-hd-date">11.11.2026</p>
<p class="oj-doc-ti">COMMISSION IMPLEMENTING REGULATION (EU) 2026/2487</p><p class="oj-normal">THE EUROPEAN COMMISSION,</p>
<p class="oj-ti-art">Article 1</p><p class="oj-sti-art">Subject matter</p><p class="oj-normal">This Regulation lays down rules &amp; procedures.</p>
<p class="oj-note">(1) OJ L, 2024/1689, 12.7.2024.</p></body></html>`;
const COM_HTML = `<p class="Logo">EUROPEAN COMMISSION</p><p class="Titreobjet_cp">Stronger education foundations for all in the age of AI</p>
<p class="Normal">First, a new industrial revolution driven by <b>artificial intelligence</b> is creating a new economy.</p>
<p class="footnote">1 See COM(2025) 1.</p><p class="Normal"> </p>`;

test('belgeMetni madde ve paragrafları sırayla alır, notları atar', () => {
  const m = belgeMetni(OJ_HTML);
  const satirlar = m.split('\n');
  assert.deepEqual(satirlar, ['COMMISSION IMPLEMENTING REGULATION (EU) 2026/2487', 'THE EUROPEAN COMMISSION,', 'Article 1', 'Subject matter', 'This Regulation lays down rules & procedures.']);
  assert.deepEqual(belgeMetni(COM_HTML).split('\n'), ['Stronger education foundations for all in the age of AI', 'First, a new industrial revolution driven by artificial intelligence is creating a new economy.']);
  assert.ok(belgeMetni('x'.repeat(50) + `<p class="oj-normal">${'a'.repeat(9000)}</p>`).length <= 7000);
});

const sparqlHent = (rows) => async (url) => {
  assert.match(String(url), /^https:\/\/publications\.europa\.eu\/webapi\/rdf\/sparql\?/);
  return { ok: true, status: 200, json: async () => yanit(...rows) };
};
const uzun = `<p class="oj-normal">${'The Commission lays down rules. '.repeat(80)}</p>`;
const SIMDI = new Date('2026-11-14T08:00:00Z');

test('öğe RSS biçiminde', async () => {
  const metinler = [];
  const [o] = await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent([R2487]), metinAl: async (u) => (metinler.push(u), uzun) });
  assert.equal(metinler[0], '32026R2487');
  assert.equal(o.guid, 'CELEX:32026R2487');
  assert.equal(o.link, 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2487');
  assert.equal(o.title, kisaBaslik(R2487.baslik.value));
  assert.equal(o.pubDate, '2026-11-11T02:40:17.746+01:00');
  assert.match(o.description, /Commission implementing regulation/);
  assert.ok(o.icerik.length > 800 && o.icerik.length <= 7000);
});

test('metin alınamazsa öğe yok', async () => {
  assert.deepEqual(await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent([R2487]), metinAl: async () => { throw new Error('403'); } }), []);
  assert.deepEqual(await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent([R2487]), metinAl: async () => `<p class="oj-normal">${'k'.repeat(500)}</p>` }), []);
});

test(`en çok ${8} belge`, async () => {
  assert.equal(EN_COK_BELGE, 8);
  const rows = Array.from({ length: 12 }, (_, i) => satir(`3202600${String(i).padStart(2, '0')}`, 'REG', 'artificial intelligence', `2026-11-${String(10 + i).padStart(2, '0')}T00:00:00+01:00`));
  let n = 0;
  const ogeler = await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent(rows), metinAl: async () => (n++, uzun) });
  assert.equal(n, 8);
  assert.equal(ogeler.length, 8);
});

test('SPARQL hatası fırlar', async () => {
  await assert.rejects(eurlexOgeleri({ simdi: SIMDI, hent: async () => ({ ok: false, status: 503, json: async () => ({}) }), metinAl: async () => uzun }));
});

test('sorgu penceresi simdi − 7 gün', async () => {
  let q;
  await eurlexOgeleri({ simdi: SIMDI, hent: async (u) => ((q = new URL(u).searchParams.get('query')), { ok: true, status: 200, json: async () => yanit() }), metinAl: async () => uzun });
  assert.match(q, /"2026-11-07T00:00:00"/);
});

// ── Son inceleme düzeltmeleri ───────────────────────────────────────────
import { kisaBaslik, belgeAl } from './eurlex.mjs';
import { anahtarlar, benzer } from './kaynaklar.mjs';

const RESMI = {
  '32026R2487': 'Commission Implementing Regulation (EU) 2026/2487 of 10 November 2026 laying down rules for the application of Regulation (EU) 2024/1689 of the European Parliament and of the Council as regards the establishment, development, implementation, operation and supervision of AI regulatory sandboxes',
  '32026D2274': 'Commission Implementing Decision (EU) 2026/2274 of 12 October 2026 on the harmonised standards for high-risk AI systems drafted in support of Regulation (EU) 2024/1689 of the European Parliament and of the Council',
  '32026R1755': 'Commission Implementing Regulation (EU) 2026/1755 of 20 July 2026 on detailed arrangements for the conduct of certain proceedings by the Commission pursuant to Regulation (EU) 2024/1689 of the European Parliament and of the Council',
  '52026PC0681': "Proposal for a REGULATION OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL EU KIDS ACT - 'EU Keeping Internet Digital Spaces Accountable and Trustworthy'",
  '52026DC0770': 'COMMUNICATION FROM THE COMMISSION TO THE EUROPEAN PARLIAMENT, THE COUNCIL, THE EUROPEAN ECONOMIC AND SOCIAL COMMITTEE AND THE COMMITTEE OF THE REGIONS Stronger education foundations for all in the age of AI',
  '52026XC06005': 'Communication from the Commission – Guidelines on the implementation of the transparency obligations for certain AI systems under Article 50 of Regulation (EU) 2024/1689 (the AI Act)',
};

test('kısa başlık resmî kalıbı atar, konuyu bırakır', () => {
  assert.equal(kisaBaslik(RESMI['32026R2487']), 'AI Act: the establishment, development, implementation, operation and supervision of AI regulatory sandboxes');
  assert.equal(kisaBaslik(RESMI['32026D2274']), 'the harmonised standards for high-risk AI systems drafted in support of the AI Act');
  assert.equal(kisaBaslik(RESMI['52026DC0770']), 'Stronger education foundations for all in the age of AI');
  assert.equal(kisaBaslik('Council conclusions on teachers in the era of artificial intelligence (AI)'), 'Council conclusions on teachers in the era of artificial intelligence (AI)');
});

// 2026-11-18'de yayımlanan iki haber, inceleme sırasında 12 EUR-Lex belgesini "zaten yazıldı" diye eliyordu.
test('kısa başlık ilgisiz yayımlanmış haberlerle çakışmaz', () => {
  const yayimlanan = ['UK Parliament committee proposes legislation to regulate dangerous AI models', 'Meta fined $887 million by Italian data watchdog over photo access'].map(anahtarlar);
  for (const [celex, baslik] of Object.entries(RESMI)) {
    assert.ok(!yayimlanan.some((y) => benzer(y, anahtarlar(kisaBaslik(baslik)))), celex);
  }
});

const C_HTML = `<p class="oj-doc-ti">Guidelines on Article 50</p><table class="oj-table"><tr>
<td><p class="oj-normal">(1)</p></td><td><span>Article 50 of the AI Act sets out transparency obligations for providers and deployers.</span></td></tr></table>`;

test('belgeMetni C serisi tablodaki numaralı paragrafları alır', () => {
  assert.deepEqual(belgeMetni(C_HTML).split('\n'), ['Guidelines on Article 50', '(1) Article 50 of the AI Act sets out transparency obligations for providers and deployers.']);
});

test('yalnız numara ve başlıktan oluşan metin yetmez', async () => {
  const numaralar = Array.from({ length: 400 }, (_, i) => `<p class="oj-normal">(${i + 1})</p>`).join('');
  assert.deepEqual(await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent([R2487]), metinAl: async () => numaralar }), []);
});

const yanitBelge = (status, govde, basliklar = {}) => async () => ({ ok: status >= 200 && status < 300, status, headers: new Headers(basliklar), text: async () => govde });

test('belgeAl metni Cellar içerik anlaşmasıyla ister (eur-lex.europa.eu otomatik isteğe WAF sınaması döndürür)', async () => {
  const istekler = [];
  const hent = async (url, init) => (istekler.push({ url, init }), new Response(uzun, { headers: { 'content-type': 'application/xhtml+xml;charset=UTF-8' } }));
  assert.equal(await belgeAl('32026R2487', { hent }), uzun);
  assert.equal(istekler[0].url, 'http://publications.europa.eu/resource/celex/32026R2487');
  assert.equal(istekler[0].init.headers['Accept-Language'], 'eng');
  assert.match(istekler[0].init.headers.Accept, /xhtml/);
  assert.equal(istekler[0].init.redirect, 'follow');
});

test('belgeAl hata, HTML olmayan ve boş yanıtı hata sayar', async () => {
  await assert.rejects(belgeAl('32026R2487', { hent: yanitBelge(404, 'x', { 'content-type': 'text/html' }) }), /32026R2487.*404/);
  await assert.rejects(belgeAl('32026R2487', { hent: yanitBelge(200, '%PDF', { 'content-type': 'application/pdf' }) }), /pdf/);
  await assert.rejects(belgeAl('32026R2487', { hent: yanitBelge(200, '', { 'content-type': 'text/html' }) }), /boş/);
});

test('belgeAl 300 Multiple Choices yanıtında ilk DOC bağlantısını izler', async () => {
  const DOC1 = 'http://publications.europa.eu/resource/cellar/0b1c2d3e-0000-11f0-9a1b-01aa75ed71a1.0006.03/DOC_1';
  const secenek = `<html><body><a href="${DOC1}">DOC_1</a> <a href="${DOC1.replace('DOC_1', 'DOC_2')}">DOC_2</a></body></html>`;
  const istenen = [];
  const hent = async (url) => {
    istenen.push(String(url));
    return istenen.length === 1
      ? new Response(secenek, { status: 300, headers: { 'content-type': 'text/html' } })
      : new Response(uzun, { headers: { 'content-type': 'text/html' } });
  };
  assert.equal(await belgeAl('22026A02323', { hent }), uzun);
  assert.deepEqual(istenen, ['http://publications.europa.eu/resource/celex/22026A02323', DOC1]);
  await assert.rejects(belgeAl('22026A02323', { hent: yanitBelge(300, '<html></html>', { 'content-type': 'text/html' }) }), /22026A02323.*300/);
});

test('kısa metin uyarı yazar', async (t) => {
  const uyari = t.mock.method(console, 'warn', () => {});
  await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent([R2487]), metinAl: async () => '<p class="oj-normal">kısa</p>' });
  assert.match(String(uyari.mock.calls[0]?.arguments[0]), /32026R2487/);
});

test('görülmüş belgenin metni yeniden çekilmez', async () => {
  let n = 0;
  const ogeler = await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent([R2487, XC]), metinAl: async () => (n++, uzun), goruldu: (guid) => guid === 'CELEX:32026R2487' });
  assert.equal(n, 1);
  assert.deepEqual(ogeler.map((o) => [o.guid, Boolean(o.icerik)]), [['CELEX:52026XC06005', true], ['CELEX:32026R2487', false]]);
});

test('tarih belgenin kendi tarihidir, yoksa giriş tarihi', async () => {
  const tarihli = { ...R2487, belgeTarihi: { type: 'typed-literal', value: '2026-11-10' } };
  assert.match(sorgu('2026-11-01'), /work_date_document/);
  const [a, b] = await eurlexOgeleri({ simdi: SIMDI, hent: sparqlHent([tarihli, XC]), metinAl: async () => uzun });
  assert.equal(b.pubDate, '2026-11-10');
  assert.match(b.description, /2026-11-10/);
  assert.equal(a.pubDate, '2026-11-12T02:38:24.935+01:00');
  assert.match(b.description, /Regulation \(EU\) 2026\/2487 of 10 November 2026/); // resmî başlık açıklamada kalır
});

test('belgeMetni içindekiler tablosunu atar', () => {
  const html = `<body><p>Table of Contents</p><table><tr><td>2.1. Overview of the transparency obligations in Article 50 AI Act</td><td>3</td></tr>
<tr><td>1. BACKGROUND AND OBJECTIVES 3</td></tr></table><p class="oj-ti-grseq-1">1. BACKGROUND AND OBJECTIVES</p><p>Article 50 sets out obligations.</p></body>`;
  assert.deepEqual(belgeMetni(html).split('\n'), ['1. BACKGROUND AND OBJECTIVES', 'Article 50 sets out obligations.']);
});
