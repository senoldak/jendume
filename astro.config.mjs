import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { dizinlenir } from './src/lib/kalite.mjs';
import { bolumKapakYolu, haberKapakYolu, kapakliKimlikler } from './src/lib/kapak.mjs';
import { haberYolu, karsiYol } from './src/lib/yollar.mjs';
import { esKimligi } from './src/lib/es-kimlik.mjs';
import { sozlukEklentisi } from './src/lib/sozluk.mjs';
import { onyuzMaddesiYayinda } from './src/lib/yayinda.mjs';
import { haritadanCikanListe } from './src/lib/harita-liste.mjs';
import { satteri } from '@astrojs/markdown-satteri';
import { fileURLToPath } from 'node:url';
import { satteriGraf } from './src/lib/graf/kart.mjs';
import { grafDenetle } from './src/lib/graf/etkilesim-denetim.mjs';

const SITE = 'https://jendume.com';

// Haber gövdesindeki grafikler etkileşimli karttır (src/lib/graf). Derleme sonunda hiçbir sayfada grafik resmi (/grafik/…/graf-N.svg)
// kalmamalı ve grafiği olan her sayfa stil ve betiği yüklemeli; eksik varsa grafik sessizce statik kalır, o yüzden derleme durur.
const grafDenetimi = () => ({
  name: 'graf-denetimi',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      if (process.env.GRAF_KART === '0') return; // kart kapalı derlemede resimler bilerek kalır
      const { sayfa, grafik, hatalar } = await grafDenetle(fileURLToPath(dir));
      if (hatalar.length) throw new Error(['Grafik denetimi başarısız (' + hatalar.length + '):', ...hatalar.slice(0, 20)].join('\n'));
      logger.info(`${grafik} grafik ${sayfa} sayfada: hepsi etkileşimli kart, resim kalmadı.`);
    },
  },
});

// Gövdesi çok kısa haberler (src/lib/kalite.mjs) noindex alır; site haritasına girmesinler diye ayrıca toplanır.
const kisaHaberler = new Set();
// `esId` taşıyan (iki dilin adresi farklı) haberlerin "dil/kimlik" → karşı dildeki kimlik eşlemesi (src/lib/es-kimlik.mjs).
const haberEsleri = new Map();
const haberEsi = (dil, id) => haberEsleri.get(`${dil}/${id}`);

// Site haritası için haber yolu → { lastmod, kapak } eşlemesi (içerik koleksiyonu config'te okunamadığı için dosyadan).
function haberBilgisi() {
  const map = new Map();
  for (const lang of ['en', 'tr']) {
    const dir = path.resolve('src/content/haberler', lang);
    if (!fs.existsSync(dir)) continue;
    const dilHaberleri = [];
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md')) continue;
      const md = fs.readFileSync(path.join(dir, file), 'utf8');
      const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const field = (k) => fm.match(new RegExp(`^${k}:\\s*["']?([^"'\\r\\n]+)`, 'm'))?.[1]?.trim();
      // Taslak ve tarihi gelmemiş (planlanmış) yazı vakti gelene kadar ne haritaya ne kapak seçimine ne IndexNow'a
      // girer; her dil kendi dosyasının tarihiyle süzülür (src/lib/yayinda.mjs, news.ts ile aynı kural).
      if (!onyuzMaddesiYayinda(md)) continue;
      const date = new Date(field('date') ?? '');
      if (Number.isNaN(date.valueOf())) continue;
      const updated = new Date(field('updated') ?? '');
      const id = file.replace(/\.md$/, '');
      const es = esKimligi(md);
      if (es) haberEsleri.set(`${lang}/${id}`, es);
      // Kapak seçimi bütün yayımlanmış haberler üzerinden yapılır (kısa haberler dahil; src/lib/news.ts ile aynı).
      dilHaberleri.push({ id, date, category: field('category') ?? '' });
      if (!dizinlenir(md)) {
        kisaHaberler.add(`${SITE}${haberYolu(lang, id)}`);
        continue;
      }
      map.set(`${SITE}${haberYolu(lang, id)}`, {
        lastmod: (Number.isNaN(updated.valueOf()) ? date : updated).toISOString(),
      });
    }
    // Kendi kapağı olmayan eski haber bölüm kapağını gösterir (bütçe: src/lib/kapak.mjs).
    const kapakli = kapakliKimlikler(dilHaberleri);
    for (const h of dilHaberleri) {
      const haber = map.get(`${SITE}${haberYolu(lang, h.id)}`);
      if (haber) haber.kapak = SITE + (kapakli.has(h.id) ? haberKapakYolu(lang, h.id) : bolumKapakYolu(lang, h.category));
    }
  }
  return map;
}

const haberler = haberBilgisi();
const ROOT = `${SITE}/`;

// public/_redirects kaynakları (ör. /en/yayin-ilkeleri/ → /en/editorial-standards/) yönlendirme sayfasıdır; haritaya girmez.
const yonlendirmeler = new Set(
  (fs.existsSync('public/_redirects') ? fs.readFileSync('public/_redirects', 'utf8') : '')
    .split(/\r?\n/)
    .map((s) => s.trim().split(/\s+/)[0])
    .filter((s) => s.startsWith('/'))
    .map((s) => `${SITE}${s}`),
);
// Derlenmiş sayfa (dist/…/index.html) var mı, dizine giriyor mu? Site haritası astro:build:done'da yazıldığı için
// sayfalar diskte hazırdır. noindex alan her sayfa (kısa haber vb.) haritaya girmez.
const sayfaDurumu = new Map();
function sayfa(url) {
  if (sayfaDurumu.has(url)) return sayfaDurumu.get(url);
  const yol = new URL(url).pathname;
  const dosya = path.resolve('dist', `.${yol}`, yol.endsWith('/') ? 'index.html' : '');
  let durum = { var: false, noindex: false };
  if (fs.existsSync(dosya) && fs.statSync(dosya).isFile()) {
    const html = fs.readFileSync(dosya, 'utf8');
    durum = { var: true, noindex: /<meta name="robots" content="noindex/.test(html) };
  }
  sayfaDurumu.set(url, durum);
  return durum;
}
// JSON uç noktaları (arama dizini) sayfa değildir.
const haritaDisi = (url) => url.endsWith('.json') || kisaHaberler.has(url) || yonlendirmeler.has(url) || sayfa(url).noindex;

// hreflang eşleri: yol parçaları dile göre değiştiği için (/tr/haber/… ↔ /en/news/…; src/lib/yollar.mjs)
// i18n eklentisinin önek eşlemesi yetmez; karşı yol hesaplanır ve yalnız gerçekten var olan, dizine giren eş verilir.
function hreflangEsleri(url) {
  const yol = new URL(url).pathname;
  const m = /^\/(tr|en)\//.exec(yol);
  if (!m) return undefined;
  const dil = m[1];
  const karsi = `${SITE}${karsiYol(yol, dil === 'tr' ? 'en' : 'tr', haberEsi)}`;
  if (haritaDisi(karsi) || !sayfa(karsi).var) return undefined;
  const en = dil === 'en' ? url : karsi;
  return [
    { url: en, lang: 'en' },
    { url: dil === 'tr' ? url : karsi, lang: 'tr' },
    { url: en, lang: 'x-default' },
  ];
}

export default defineConfig({
  // Astro 7 varsayılanı "jsx": satır sonundaki boşluğu etiket kenarında siler (ör. "</a>" + yeni satır + "kelime" bitişik çıkar). true: tek boşluğa indirir.
  compressHTML: true,
  site: SITE,
  integrations: [
    grafDenetimi(),
    sitemap({
      // Kategori ve konu sayfalaması haritaya girmez (src/lib/harita-liste.mjs).
      filter: (page) => !haritaDisi(page) && !haritadanCikanListe(new URL(page).pathname),
      serialize(item) {
        // Kök (/) dil seçim sayfasıdır: /en/ ile /tr/'nin x-default'u.
        if (item.url === ROOT || item.url === `${SITE}/en/` || item.url === `${SITE}/tr/`) {
          item.links = [
            { url: `${SITE}/en/`, lang: 'en' },
            { url: `${SITE}/tr/`, lang: 'tr' },
            { url: ROOT, lang: 'x-default' },
          ];
        } else {
          const esler = hreflangEsleri(item.url);
          if (esler) item.links = esler;
          else delete item.links;
        }
        const haber = haberler.get(item.url);
        if (haber) {
          item.lastmod = haber.lastmod;
          if (haber.kapak) item.img = [{ url: haber.kapak }];
        }
        return item;
      },
      // Site haritası dile ve türe göre bölünür (sitemap-<tür>-0.xml; geri kalan sitemap-pages-0.xml). Search
      // Console'da her harita ayrı gönderilir; "Sayfa dizine ekleme" raporu her parçanın dizin oranını ayrı gösterir.
      // Eklenti parçaları birbirinden ayırmaz, koşullar örtüşmemeli.
      chunks: {
        'haber-tr': (item) => (new URL(item.url).pathname.startsWith('/tr/haber/') ? item : undefined),
        'news-en': (item) => (new URL(item.url).pathname.startsWith('/en/news/') ? item : undefined),
        sozluk: (item) => (/^\/(tr\/sozluk|en\/glossary)\//.test(new URL(item.url).pathname) ? item : undefined),
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  // Haber gövdesinde sözlük terimlerinin ilk geçişi sözlük sayfasına bağlanır (haber başına en fazla 3; src/lib/sozluk.mjs).
  markdown: {
    processor: satteri({ mdastPlugins: [sozlukEklentisi()], hastPlugins: [satteriGraf()] }),
  },
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  // CSP (public/_headers) satır içi betiğe izin vermez: küçük betikler de ayrı dosya (/_astro/*.js) olsun.
  vite: { build: { assetsInlineLimit: 0 } },
});
