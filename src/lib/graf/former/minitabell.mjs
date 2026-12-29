// Mini tablo: satırda etiket, değer + satır içi çubuk (seri 0) ve değişim (seri 1; seri.isaret ise +/− işaretli).
// Her seri kendi ondalığını (desimaler) ve birimini (enhet) taşıyabilir.
// Tek seride değişim sütunu ve çubuk yoktur: satırlar çoğu kez ayrı ölçülerdir (gün, saat, yüzde), boyları karşılaştırılmaz.
import { bi, buyuk, kortEnhet, kortNavn, r2, svgKabuk, tall, tekst, tom, olcuEnhet, verdiTekst } from '../felles.mjs';

// Karma birim: seride ya da (tek seride) satırda prosent / suffiks / desimaler. İki sütunda birim başlığın altında, tek
// sütunda değerin yanında yazılır; utenTegn ikinci sütunda '+' koymaz.
const RAD = 40, TOPP0 = 30;

/** @param {import('../sema.mjs').GrafData} d @param {{ bred?: boolean }} [o] @returns {import('../sema.mjs').Tegning} */
export function tegn(d, o = {}) {
  const bredde = o.bred ? 900 : 400;
  const [verdi, ikinci] = d.serier;
  const tek = !ikinci;
  const birimSatiri = !tek && !!(verdi.suffiks || ikinci.suffiks);
  const TOPP = birimSatiri ? TOPP0 + 16 : TOPP0;
  const endring = ikinci ?? { navn: '', punkter: [] };
  // Seri başına prosent (zincir): true '%' yazar, false ise genel yüzde biriminden bağımsız düz sayı.
  const enhDe = (s) => (s.prosent === true ? '%' : s.prosent === false && kortEnhet(s.enhet ?? d.enhet) === '%' ? '' : kortEnhet(s.enhet ?? d.enhet));
  const enhVerdi = olcuEnhet(verdi, enhDe(verdi));
  const enhEndring = olcuEnhet(endring, enhDe(endring));
  const desV = verdi.desimaler ?? d.desimaler ?? 0;
  const desE = endring.desimaler ?? d.desimaler ?? 0;
  const fv = (q) => (tom(q.y) ? '–' : verdiTekst(q.y, q.desimaler ?? desV, olcuEnhet(q, enhVerdi)));
  const fe = (y) => {
    if (tom(y)) return '–';
    const t = bi(y, desE, enhEndring);
    const null0 = !/[1-9]/.test(tall(y, desE));
    return `${endring.isaret && y > 0 && !null0 ? '+' : ''}${t}`;
  };
  // Sütunun birimi başlığın altındaysa hücrede yalnız sayı durur.
  const celle = (metin, s) => (birimSatiri && s.suffiks && metin.endsWith(` ${s.suffiks}`) ? metin.slice(0, -s.suffiks.length - 1) : metin);
  const fremhev = d.valg?.fremhev?.map(String) ?? [];
  const maks = Math.max(0, ...verdi.punkter.map((q) => q.y ?? 0)) || 1;
  const XB = tek ? bredde + 8 : o.bred ? 420 : 205, BW = o.bred ? 240 : 70;
  const deler = [
    tekst(XB - 8, 16, buyuk(kortNavn(verdi.navn, 18)), 'class="g-overtekst" text-anchor="end"'),
    tek ? '' : tekst(bredde, 16, buyuk(kortNavn(endring.navn, 14)), 'class="g-overtekst" text-anchor="end"'),
    birimSatiri && verdi.suffiks ? tekst(XB - 8, 32, verdi.suffiks, 'text-anchor="end"') : '',
    birimSatiri && ikinci.suffiks ? tekst(bredde, 32, ikinci.suffiks, 'text-anchor="end"') : '',
    `<line class="g-akse-sterk" x1="0" x2="${bredde}" y1="${TOPP - 6}" y2="${TOPP - 6}"/>`,
  ];
  const punkter = verdi.punkter.map((q, i) => {
    const e = endring.punkter.find((r) => String(r.x) === String(q.x))?.y ?? null;
    const y0 = TOPP + i * RAD;
    const ut = fremhev.includes(String(q.x));
    deler.push(`<g data-i="${i}"><rect x="0" y="${y0}" width="${bredde}" height="${RAD}" class="g-luft"/>`);
    deler.push(tekst(0, y0 + 25, kortNavn(String(q.x), o.bred ? 40 : tek ? 40 : 22), ut ? 'class="g-t-sterk"' : 'class="g-t-blekk"'));
    deler.push(tekst(XB - 8, y0 + 25, celle(fv(q), verdi), `text-anchor="end" class="${ut ? 'g-t-sterk' : 'g-t-blekk'}"`));
    if (!tek && !tom(q.y)) deler.push(`<rect x="${XB}" y="${y0 + 14}" width="${r2(Math.max(1, (BW * Math.max(0, q.y)) / maks))}" height="14" class="${ut ? 'g-f-su' : 'g-f-bar'}"/>`);
    if (!tek) deler.push(tekst(bredde, y0 + 25, celle(fe(e), endring), `text-anchor="end" class="g-t-sterk${ut ? ' g-t-su' : ''}"`));
    deler.push(`<line class="g-akse-linje" x1="0" x2="${bredde}" y1="${y0 + RAD}" y2="${y0 + RAD}"/></g>`);
    return { x: XB + BW / 2, y: y0 + 8, tekst: `${q.x}\n${verdi.navn}: ${fv(q)}${tek ? '' : `\n${endring.navn}: ${fe(e)}`}` };
  });
  const H = TOPP + verdi.punkter.length * RAD + 4;
  const beskrivelse = `${d.tittel}. ${verdi.navn} / ${endring.navn}.`;
  return {
    svg: svgKabuk(bredde, H, beskrivelse, deler.join('')),
    bredde, hoyde: H, modus: 'element', punkter,
    tabell: { kolonner: ['', verdi.navn, ...(tek ? [] : [endring.navn])], rader: verdi.punkter.map((q) => [String(q.x), fv(q), ...(tek ? [] : [fe(endring.punkter.find((r) => String(r.x) === String(q.x))?.y ?? null)])]) },
    beskrivelse,
  };
}
