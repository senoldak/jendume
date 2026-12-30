import test from 'node:test';
import assert from 'node:assert/strict';
import { z } from 'astro/zod';
import { YAZI_TURLERI, VARSAYILAN_YAZI_TURU, aciklayiciMi, analizMi, kisiYazariMi } from './yazi-turu.mjs';

// src/content.config.ts'deki alanın aynısı.
const alan = z.enum(YAZI_TURLERI).default(VARSAYILAN_YAZI_TURU);

test('YAZI_TURLERI: haber, aciklayici, referans, analiz', () => {
  assert.deepEqual([...YAZI_TURLERI], ['haber', 'aciklayici', 'referans', 'analiz']);
});

test('yaziTuru: alan yoksa varsayılan haber', () => {
  assert.equal(VARSAYILAN_YAZI_TURU, 'haber');
  assert.equal(alan.parse(undefined), 'haber');
});

test('yaziTuru: geçersiz değer şemada reddedilir', () => {
  assert.equal((YAZI_TURLERI as readonly string[]).includes('yorum'), false);
  assert.equal(alan.safeParse('yorum').success, false);
  assert.equal(alan.safeParse('referans').success, true);
  assert.equal(alan.safeParse('analiz').success, true);
});

test('aciklayiciMi: aciklayici ve referans true, haber ve boş false', () => {
  assert.equal(aciklayiciMi({ yaziTuru: 'referans' }), true);
  assert.equal(aciklayiciMi({ yaziTuru: 'aciklayici' }), true);
  assert.equal(aciklayiciMi({ yaziTuru: 'haber' }), false);
  assert.equal(aciklayiciMi({}), false);
  assert.equal(aciklayiciMi(undefined), false);
});

test('analizMi: yalnız analiz true; analiz açıklayıcı sayılmaz', () => {
  assert.equal(analizMi({ yaziTuru: 'analiz' }), true);
  assert.equal(analizMi({ yaziTuru: 'aciklayici' }), false);
  assert.equal(analizMi({}), false);
  assert.equal(analizMi(undefined), false);
  assert.equal(aciklayiciMi({ yaziTuru: 'analiz' }), false);
});

test('kisiYazariMi: analiz, açıklayıcı ve referans kişi imzalı; haber ve boş site adıyla',()=>{
  assert.equal(kisiYazariMi({ yaziTuru: 'analiz' }), true);
  assert.equal(kisiYazariMi({ yaziTuru: 'aciklayici' }), true);
  assert.equal(kisiYazariMi({ yaziTuru: 'referans' }), true);
  assert.equal(kisiYazariMi({ yaziTuru: 'haber' }), false);
  assert.equal(kisiYazariMi({ yaziTuru: 'haber', uretim: 'yazi-isleri' } as never), false);
  assert.equal(kisiYazariMi({}), false);
  assert.equal(kisiYazariMi(undefined), false);
  assert.equal(kisiYazariMi(null), false);
});

test('yazarTuru: dizi zincirinde dizi (yazar kuruluş, Şenol Dak editör); elle yazılmış analiz kisi; öteki kurulus', async () => {
  const { yazarTuru } = await import('./yazi-turu.mjs');
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  assert.equal(yazarTuru({ yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D }), 'dizi');
  assert.equal(yazarTuru({ yaziTuru: 'analiz', dizi: D }), 'kisi');
  assert.equal(yazarTuru({ yaziTuru: 'analiz', uretim: 'yazi-isleri' }), 'kisi');
  assert.equal(yazarTuru({ yaziTuru: 'haber', uretim: 'yazi-isleri', dizi: D }), 'dizi');
  assert.equal(yazarTuru({}), 'kurulus');
});

test('yazarTuru: Şenol Dak yazar listelerine (yazar sayfası, etkinlik, RSS, llms) yalnız kisi girer; dizi bölümü girmez', async () => {
  const { yazarTuru } = await import('./yazi-turu.mjs');
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  const yazilar = [
    { yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D },
    { yaziTuru: 'aciklayici' },
    { yaziTuru: 'haber' },
  ] as const;
  assert.deepEqual(yazilar.filter((v) => yazarTuru(v) === 'kisi'), [{ yaziTuru: 'aciklayici' }]);
});

test('Analiz listesi süzgeci: analizMi ve yazarTuru kisi; zincirin dizi bölümü (analiz olsa da) girmez', async () => {
  const { yazarTuru } = await import('./yazi-turu.mjs');
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  const dizi = { yaziTuru: 'analiz', uretim: 'yazi-isleri', dizi: D } as const;
  const duz = { yaziTuru: 'analiz', uretim: 'yazi-isleri' } as const;
  const elle = { yaziTuru: 'analiz', dizi: D } as const;
  const liste = [dizi, duz, elle].filter((v) => analizMi(v) && yazarTuru(v) === 'kisi');
  assert.deepEqual(liste, [duz, elle]);
});

test('yazarTuru: dizi + ajan da dizi (kuruluş yazar, Şenol Dak editör), kisi listelerine ve Analiz listesine girmez; dizisiz ajan değişmez', async () => {
  const { yazarTuru, diziAjanMi } = await import('./yazi-turu.mjs');
  const D = { kimlik: 'a', ad: 'Abc', sira: 1 };
  for (const yaziTuru of ['analiz', 'haber', 'aciklayici'] as const) {
    const v = { yaziTuru, uretim: 'ajan', dizi: D };
    assert.equal(diziAjanMi(v), true);
    assert.equal(yazarTuru(v), 'dizi');
    assert.equal(analizMi(v) && yazarTuru(v) === 'kisi', false);
  }
  assert.equal(diziAjanMi({ yaziTuru: 'analiz', uretim: 'ajan' }), false);
  assert.equal(diziAjanMi({ yaziTuru: 'analiz', dizi: D }), false);
  assert.equal(yazarTuru({ yaziTuru: 'analiz', uretim: 'ajan' }), 'kisi');
  assert.equal(yazarTuru({ yaziTuru: 'haber', uretim: 'ajan' }), 'kurulus');
  assert.equal(yazarTuru({ yaziTuru: 'analiz', dizi: D }), 'kisi');
});
