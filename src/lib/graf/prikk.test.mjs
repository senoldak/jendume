import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validerGraf } from './sema.mjs';

test('valg.prikk sıfır ya da negatifse grafik reddedilir (0 sonsuz nokta çizdirirdi)', () => {
  const d = (prikk) => ({ form: 'prikksoyle', tittel: 't', enhet: '%', kilde: { navn: 'k' }, serier: [{ navn: 's', punkter: [{ x: 'a', y: 1 }] }], valg: { prikk } });
  for (const p of [0, -1, NaN]) assert.ok(validerGraf(d(p)).includes('valg.prikk pozitif olmalı'), String(p));
  assert.ok(!validerGraf(d(0.5)).includes('valg.prikk pozitif olmalı'));
});
