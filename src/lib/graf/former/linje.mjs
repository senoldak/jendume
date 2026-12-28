// valg.trapp basamaklı çizgi, seri stil 'esik' kesik eşik çizgisi (sonunda yalnız adı), valg.prognoseFra o etiketten sonrası kesik tahmin çizgisi.
// Çizgi: tek ya da çok seri (en çok 3). valg.noktalar her veri noktasına yuvarlak koyar ("nokta grafik"); ilk seri yeşil,
// ikincisi mürekkep, üçüncüsü gri. Öteki seriler ilk serinin x etiketlerine göre hizalanır; eksik etiket boşluk olur.
import { bi, esc, etikettIndekser, fineTikker, kortEnhet, kortNavn, r2, skala, sti, T, tall, tekst, tikkDesimaler, tom, trappSti } from '../felles.mjs';
import { hendelser, merker } from './linjepynt.mjs';

const B = 400, B_BRED = 900, H = 220, V = 40, S = 46, U = 14, A = 26;

/** Kart kimlik vermezse gradyan kimliği başlıktan türetilir (sayfada benzersiz, derlemeden derlemeye aynı). */
const nyFlateId = (d) => `g${[...d.tittel].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7).toString(36)}`;

/** @param {import('../sema.mjs').GrafData} d @param {{ bred?: boolean, id?: string, flate?: boolean }} [o] @returns {import('../sema.mjs').Tegning} */
export function tegn(d, o = {}) {
  const bredde = o.bred ? B_BRED : B;
  const des = d.desimaler ?? 1;
  const enh = kortEnhet(d.enhet);
  const etiketter = d.serier[0].punkter.map((p) => String(p.x));
  let normal = 0;
  const serier = d.serier.filter((s) => s.stil === 'esik' || ++normal <= 3).map((s, si) => (si === 0 ? s : { ...s, punkter: etiketter.map((e) => s.punkter.find((p) => String(p.x) === e) ?? { x: e, y: null }) }));
  const lengde = etiketter.length;
  const verdier = serier.flatMap((s) => s.punkter.map((p) => p.y)).filter((v) => v !== null && v !== undefined);
  const maler = (d.merknader ?? []).filter((m) => m.type === 'mal');
  const alle = [...verdier, ...maler.map((m) => m.y)];
  const log = !!d.valg?.logAkse;
  let tikker, y;
  if (log) {
    const lo = Math.floor(Math.log10(Math.min(...alle.filter((v) => v > 0))));
    const hi = Math.max(lo + 1, Math.ceil(Math.log10(Math.max(...alle))));
    tikker = Array.from({ length: hi - lo + 1 }, (_, i) => 10 ** (lo + i));
    const ly = skala(lo, hi, H - A, U);
    y = (v) => ly(Math.log10(v));
  } else {
    tikker = fineTikker(Math.min(...alle), Math.max(...alle));
    y = skala(tikker[0], tikker.at(-1), H - A, U);
  }
  const x = (i) => (lengde === 1 ? (V + bredde - S) / 2 : V + (i / (lengde - 1)) * (bredde - V - S));

  const deler = [];
  deler.push('<g class="g-akse">');
  for (const t of tikker) {
    deler.push(`<line x1="${V}" x2="${bredde - S + 6}" y1="${y(t)}" y2="${y(t)}"${t === 0 ? ' class="g-null"' : ''}/>`);
    deler.push(tekst(V - 6, y(t) + 4, tall(t, log ? Math.max(0, -Math.round(Math.log10(t))) : tikkDesimaler(tikker)), 'text-anchor="end"'));
  }
  for (const i of etikettIndekser(lengde)) {
    const anker = lengde === 1 ? 'middle' : i === 0 ? 'start' : i === lengde - 1 ? 'end' : 'middle';
    deler.push(tekst(x(i), H - 7, kortNavn(etiketter[i], 12), `text-anchor="${anker}"`));
  }
  deler.push('</g>');
  for (const m of d.merknader ?? []) {
    if (m.type !== 'periode') continue;
    const a = etiketter.indexOf(String(m.fra)), b = etiketter.indexOf(String(m.til));
    if (a < 0 || b < 0) continue;
    const steg = lengde > 1 ? x(1) - x(0) : 0;
    const x0 = Math.max(V, x(a) - steg / 2), x1 = Math.min(bredde - S + 6, x(b) + steg / 2);
    deler.push(`<rect class="g-periode" x="${r2(x0)}" y="${U}" width="${r2(x1 - x0)}" height="${H - A - U}"/>`);
    if (m.tekst) deler.push(tekst((x0 + x1) / 2, U + 11, m.tekst, `class="g-periode-t" text-anchor="${(x0 + x1) / 2 > bredde - 70 ? 'end' : 'middle'}"`));
  }
  deler.push(hendelser(d, etiketter, x, U, H - A, bredde - S + 6));
  for (const m of maler) {
    deler.push(`<line class="g-mal" x1="${V}" x2="${bredde - S + 6}" y1="${r2(y(m.y))}" y2="${r2(y(m.y))}"/>`);
    deler.push(tekst(V + 4, y(m.y) - 5, m.tekst, 'class="g-mal-t"'));
  }

  if (o.flate) {
    // İlk iki seri dolgulu; dolgular çizgilerin altında.
    const bunn = y(log ? tikker[0] : Math.max(tikker[0], Math.min(0, tikker.at(-1))));
    serier.filter((s) => s.stil !== 'esik').slice(0, 2).forEach((s, si) => {
      const id = `${o.id ?? nyFlateId(d)}-f${si ? '2' : ''}`;
      deler.push(`<defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="g-stopp-topp${si ? '2' : ''}"/><stop offset="1" class="g-stopp-bunn${si ? '2' : ''}"/></linearGradient></defs>`);
      let bit = [];
      const lukk = () => {
        if (bit.length) deler.push(`<path class="g-alan" fill="url(#${id})" d="M${bit.map((q) => `${r2(q.x)} ${r2(q.y)}`).join('L')}L${r2(bit.at(-1).x)} ${r2(bunn)}L${r2(bit[0].x)} ${r2(bunn)}Z"/>`);
        bit = [];
      };
      s.punkter.forEach((q, i) => (tom(q.y) ? lukk() : bit.push({ x: x(i), y: y(q.y) })));
      lukk();
    });
  }
  const prognoseI = d.valg?.prognoseFra === undefined ? -1 : etiketter.indexOf(String(d.valg.prognoseFra));
  const yol = (q) => (d.valg?.trapp ? trappSti(q) : sti(q));
  const sd = (s) => s.desimaler ?? des;
  serier.forEach((s, si) => {
    const esik = s.stil === 'esik';
    const p = s.punkter.map((q, i) => ({ x: x(i), y: q.y === null || q.y === undefined ? null : y(q.y) }));
    deler.push(`<g class="g-serie ${esik ? 'g-esik' : `g-s${si}`}">`);
    if (prognoseI >= 0 && !esik) {
      deler.push(`<path d="${yol(p.map((q, i) => (i <= prognoseI ? q : { ...q, y: null })))}"/>`);
      deler.push(`<path class="g-prognose" d="${yol(p.map((q, i) => (i >= prognoseI ? q : { ...q, y: null })))}"/>`);
    } else deler.push(`<path d="${yol(p)}"/>`);
    if (d.valg?.noktalar && !esik) for (const q of p) if (q.y !== null) deler.push(`<circle cx="${r2(q.x)}" cy="${r2(q.y)}" r="3"/>`);
    if (!esik) deler.push(merker(d, p));
    const siste = [...s.punkter].map((q, i) => ({ q, i })).reverse().find(({ q }) => q.y !== null && q.y !== undefined);
    if (siste && esik) deler.push(tekst(x(siste.i) - 2, y(siste.q.y) - 6, s.navn, 'text-anchor="end" class="g-esik-t"'));
    else if (siste) {
      deler.push(`<circle cx="${x(siste.i)}" cy="${y(siste.q.y)}" r="3.5"/>`);
      const sisteTekst = tall(siste.q.y, sd(s));
      const forLang = x(siste.i) + 7 + sisteTekst.length * 7 > bredde;
      deler.push(tekst(forLang ? x(siste.i) - 7 : x(siste.i) + 7, y(siste.q.y) + (forLang ? -8 : 4), sisteTekst, forLang ? 'text-anchor="end" class="g-siste"' : 'class="g-siste"'));
    }
    deler.push('</g>');
  });
  const tahmin = T('tahmin', 'forecast');
  const etiketAd = (i) => (prognoseI >= 0 && i > prognoseI ? `${etiketter[i]} (${tahmin})` : etiketter[i]);

  const punkter = [];
  for (let i = 0; i < lengde; i++) {
    const verdi = serier.map((s) => s.punkter[i]?.y).map((v) => (v === null || v === undefined ? null : v));
    if (verdi.every((v) => v === null)) continue;
    const linjer = serier.length === 1 ? [bi(verdi[0], sd(serier[0]), enh)] : serier.map((s, si) => `${s.navn}: ${verdi[si] === null ? '–' : bi(verdi[si], sd(s), enh)}`);
    punkter.push({ x: x(i), y: Math.min(...verdi.filter((v) => v !== null).map(y)), tekst: [etiketAd(i), ...linjer].join('\n') });
  }

  const sisteVerdi = serier[0].punkter.findLast((p) => p.y !== null && p.y !== undefined);
  const beskrivelse = `${d.tittel}. ${T('Son değer', 'Latest value')} ${sisteVerdi ? bi(sisteVerdi.y, sd(serier[0]), enh) : '–'} (${sisteVerdi?.x ?? ''}).`;
  return {
    svg: `<svg viewBox="0 0 ${bredde} ${H}" class="g-svg" role="img" aria-label="${esc(beskrivelse)}">${deler.join('')}</svg>`,
    bredde, hoyde: H, modus: 'serie', punkter, ramme: { topp: U, bunn: H - A },
    nokkel: serier.length > 1 ? serier.map((s, si) => ({ navn: s.navn, klasse: s.stil === 'esik' ? 'g-esik' : `g-s${si}` })) : undefined,
    tabell: { kolonner: ['', ...serier.map((s) => s.navn)], rader: etiketter.map((e, i) => [etiketAd(i), ...serier.map((s) => (s.punkter[i]?.y === null || s.punkter[i]?.y === undefined ? '–' : bi(s.punkter[i].y, sd(s), enh)))]) },
    beskrivelse,
  };
}
