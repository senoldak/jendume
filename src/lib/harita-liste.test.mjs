import test from 'node:test';
import assert from 'node:assert/strict';
import { haritadanCikanListe } from './harita-liste.mjs';

test('Harita: iki dilde kategori ve konu sayfalaması çıkar', () => {
  for (const yol of ['/tr/kategori/ekonomi/2/', '/tr/konu/openai/9/', '/en/category/economy/11/', '/en/topic/amazon/2/']) {
    assert.equal(haritadanCikanListe(yol), true, yol);
  }
});

test('Harita: ana liste sayfaları, günün özeti ve yazılar kalır', () => {
  for (const yol of ['/tr/kategori/ekonomi/', '/tr/konu/', '/en/topic/amazon/', '/en/category/ai/', '/tr/gunun-ozeti/2026-12-01/', '/tr/haber/x-2/', '/en/news/y/', '/']) {
    assert.equal(haritadanCikanListe(yol), false, yol);
  }
});
