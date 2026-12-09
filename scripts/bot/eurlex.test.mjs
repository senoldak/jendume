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
  assert.deepEqual(k[1], { celex: '32026R2487', tur: 'REG_IMPL', baslik: R2487.baslik.value, girdi: '2026-11-11T02:40:17.746+01:00' });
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
  assert.equal(metinler[0], 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026R2487');
  assert.equal(o.guid, 'CELEX:32026R2487');
  assert.equal(o.link, 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2487');
  assert.equal(o.title, R2487.baslik.value);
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
