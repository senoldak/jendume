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
