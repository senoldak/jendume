// Telegram Günün Özeti kapağı (1200×675 SVG), /tr/gunun-ozeti/<gün>/ sayfasının paylaşım görseli. Haber kapağının
// dili (ciz.ts): kâğıt zemin, sağ üstten yayılan noktalı yeşil halkalar, sol altta levha + "jen dume". kifobu kartı örnek alındı (sahibi):
// tek başlık "Günün Özeti", altında en çok dört haber başlığı (yeşil nokta imleç), sağ altta tarih ve yeşil çizgi.
// Başlık en çok iki satır olur; sığmayan başlık kesilmez ("…" yok), kapağa girmez, "+N haber daha"ya eklenir.
import { KIMLIK, genislik, logo, metin, type MetinAyar } from '../lib/kimlik.ts';
import { listeSigdir } from '../../scripts/bot/gunun-ozeti.mjs';
import { KAPAK_G, KAPAK_Y, noktaliHalkalar } from './ciz.ts';

const KENAR = 80;
const IMLEC = 26;
// kapak 1200×675 (site, Telegram); dikey 1080×1350 (LinkedIn akışı): liste tam genişlik, daha büyük yazı, daha çok başlık.
// Halkalar kapakta sağ üstten (haber kapağı gibi), dikeyde listenin altındaki boş sağ alttan yayılır; dikeyde tarih
// okunsun diye ilk halka köşeden 290 px uzakta başlar.
const BICIMLER = {
  kapak: { G: KAPAK_G, Y: KAPAK_Y, daire: { cx: 1130, cy: 40, ilk: 40, son: 790 }, listeG: 760, bb: 80, mb: 29, azamiOge: 4, ust: 88, ara: 26, azamiSatir: 2, kucuk: 24, tarihB: 22 },
  dikey: { G: 1080, Y: 1350, daire: { cx: 1080, cy: 1350, ilk: 290, son: 940 }, listeG: 1080 - 2 * KENAR, bb: 100, mb: 40, azamiOge: 7, ust: 150, ara: 40, azamiSatir: 3, kucuk: 30, tarihB: 28 },
};

/** Sözcük sınırında satırlara böler; hiçbir zaman kısaltmaz. */
function satirla(s: string, maks: number, ayar: MetinAyar) {
  const out: string[] = [];
  let satir = '';
  for (const k of s.split(/\s+/).filter(Boolean)) {
    const aday = satir ? `${satir} ${k}` : k;
    if (satir && genislik(aday, ayar) > maks) {
      out.push(satir);
      satir = k;
    } else satir = aday;
  }
  if (satir) out.push(satir);
  return out;
}

const ozAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// baslik: kartın tek başlığı; bülten dikey kartında "Sabah Bülteni" gibi (LinkedIn), varsayılan Günün Özeti.
export function ozetKapakSvg({ tarih, basliklar, toplam, bicim = 'kapak', baslik = 'Günün Özeti' }: { tarih: string; basliklar: string[]; toplam: number; bicim?: 'kapak' | 'dikey'; baslik?: string }) {
  const { G, Y, daire: DAIRE, listeG: LISTE_G, bb, mb, azamiOge, ust, ara, azamiSatir, kucuk, tarihB } = BICIMLER[bicim];
  const baslikTaban = ust + bb * 0.72;
  let svg = metin(baslik, KENAR - 2, baslikTaban, { wght: 700, boyut: bb, renk: KIMLIK.murekkep, aralik: -0.02 });

  const satirAdim = mb * 1.2;
  // Maddeler arasında ince çizgi (kifobu kartı gibi): her maddenin üstünde ve altında ara/2 boşluk.
  const ayar: MetinAyar = { wght: 500, boyut: mb, renk: KIMLIK.murekkep };
  const dahaAyar: MetinAyar = { wght: 500, boyut: kucuk, renk: KIMLIK.gri };
  const ustCizgi = baslikTaban + 40; // listenin üst çizgisi
  const ilk = ustCizgi + ara / 2 + mb * 0.72; // ilk maddenin taban çizgisi
  const altUst = Y - 62 - 56; // logo satırının üstü
  const sonraki = (y: number, n: number) => y + (n - 1) * satirAdim + mb + ara; // bir sonraki maddenin taban çizgisi
  const altCizgi = (y: number) => y - mb * 0.72 - ara / 2; // y: listeden sonraki (çizilmeyen) maddenin taban çizgisi
  // Listenin en alt noktası (çizimle aynı hesap): alt çizgi ya da "+N haber daha" satırının inişi.
  const listeAlti = (satirSayilari: number[], kalanVar: boolean) => {
    const c = altCizgi(satirSayilari.reduce(sonraki, ilk));
    return kalanVar ? c + 14 + kucuk : c;
  };
  const { ogeler, kalan } = listeSigdir({
    basliklar,
    toplam,
    satirla: (b: string) => satirla(b, LISTE_G - IMLEC, ayar),
    sigar: (o: { satirlar: string[] }[]) => listeAlti(o.map((x) => x.satirlar.length), toplam > o.length) + 30 <= altUst,
    azamiOge,
    azamiSatir,
  });
  const cizgi = (cy: number) => `<rect x="${KENAR}" y="${cy.toFixed(1)}" width="${LISTE_G}" height="1.5" fill="${KIMLIK.cizgi}"/>`;
  let y = ilk;
  if (ogeler.length) svg += cizgi(ustCizgi);
  for (const og of ogeler) {
    svg += `<circle cx="${KENAR + 5.5}" cy="${(y - mb * 0.36).toFixed(1)}" r="5.5" fill="${KIMLIK.yesil}"/>`;
    og.satirlar.forEach((s: string, i: number) => {
      svg += metin(s, KENAR + IMLEC, y + i * satirAdim, ayar);
    });
    y = sonraki(y, og.satirlar.length);
    svg += cizgi(altCizgi(y));
  }
  let maddeAlt = altCizgi(y);
  if (kalan > 0) {
    const taban = maddeAlt + 14 + kucuk * 0.72;
    svg += metin(`+${kalan} haber daha`, KENAR + IMLEC, taban, dahaAyar);
    maddeAlt = taban + kucuk * 0.28;
  }

  const tarihAyar: MetinAyar = { wght: 700, boyut: tarihB, renk: KIMLIK.murekkep, aralik: 0.06 };
  const tarihYazi = tarih.toLocaleUpperCase('tr-TR');
  const tg = genislik(tarihYazi, tarihAyar);
  const tTaban = Y - 62 - 20;
  svg += metin(tarihYazi, G - KENAR - tg, tTaban, tarihAyar);
  svg += `<rect x="${(G - KENAR - tg).toFixed(1)}" y="${(tTaban + 8).toFixed(1)}" width="${tg.toFixed(1)}" height="4" fill="${KIMLIK.yesil}"/>`;
  const veri = `data-basliklar="${ozAttr(JSON.stringify(ogeler.map((o: { baslik: string }) => o.baslik)))}" data-kalan="${kalan}" data-madde-alt="${maddeAlt.toFixed(1)}" data-alt-ust="${altUst}"`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${G}" height="${Y}" viewBox="0 0 ${G} ${Y}" ${veri}>` +
    `<rect width="${G}" height="${Y}" fill="${KIMLIK.kagit}"/>${noktaliHalkalar({ cx: DAIRE.cx, cy: DAIRE.cy, g: G, y: Y, ilk: DAIRE.ilk, son: DAIRE.son })}` +
    `${svg}${logo(KENAR, Y - 62, 56).svg}</svg>`
  );
}
