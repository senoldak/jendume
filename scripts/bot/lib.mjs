// JEN DUME — kelimelerin ötesinde
// İki dilli (TR, EN) haber botu ortak yardımcıları.
import { araBasliklariDuzenle, cumleDuzeni } from './baslik-duzeni.mjs';
import { haberAdresi } from './haber-adresi.mjs';
import { mkdir, readFile, readdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { geminiCagir } from './istemci.mjs';
import { gizliKaynaklar } from './gizli.mjs';
import { kalkanNotlari, ozetAlaniTemizle, paragraflaraBol, paragrafOranlari } from './dil-tr.mjs';
import { gosterilecekKaynaklar } from '../../src/lib/kaynak-adlari.mjs';

export const USER_AGENT = 'jendume-bot/1.0 (+https://github.com/senoldak/jendume)';

export const KATEGORILER = [
  'dunya',
  'yapay-zeka',
  'teknoloji',
  'bilim',
  'ekonomi',
  'perspektif',
];

export const DILLER = ['tr', 'en'];

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function hentTekst(url, headers = {}) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`Geçersiz protokol: ${parsed.protocol}`);
  }
  const hostname = parsed.hostname.toLowerCase();
  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname === '169.254.169.254' ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.local')
  ) {
    throw new Error(`Yasaklı sunucu adresi: ${hostname}`);
  }
  const ipMatch = hostname.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (ipMatch) {
    const b1 = Number(ipMatch[1]);
    const b2 = Number(ipMatch[2]);
    if (
      b1 === 0 ||
      b1 === 10 ||
      b1 === 127 ||
      (b1 === 169 && b2 === 254) ||
      (b1 === 192 && b2 === 168) ||
      (b1 === 172 && b2 >= 16 && b2 <= 31)
    ) {
      throw new Error(`Yasaklı özel IP adresi: ${hostname}`);
    }
  }

  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36 jendume-bot/1.0',
      Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*',
      ...headers,
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${url}`);
  return res.text();
}

export function varlikCoz(s = '') {
  const adli = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    shy: '',
    laquo: '«',
    raquo: '»',
    ndash: '–',
    mdash: '—',
    hellip: '…',
    lsquo: '‘',
    rsquo: '’',
    ldquo: '“',
    rdquo: '”',
    euro: '€',
    ccedil: 'ç',
    Ccedil: 'Ç',
    ouml: 'ö',
    Ouml: 'Ö',
    uuml: 'ü',
    Uuml: 'Ü',
  };
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => adli[n] ?? adli[n.toLowerCase()] ?? m);
}

export function htmlMetin(html = '') {
  return varlikCoz(
    html
      .replace(/<(script|style|figure|figcaption|iframe)[\s\S]*?<\/\1>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|h[1-6]|li|div|blockquote)>/gi, '\n\n')
      .replace(/<li[^>]*>/gi, '- ')
      .replace(/<[^>]+>/g, '')
  )
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function rssOku(xml) {
  const alan = (item, tag) => {
    const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
    return m ? varlikCoz(m[1]).trim() : '';
  };

  const items = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)];
  if (items.length > 0) {
    return items.map(([item]) => ({
      guid: alan(item, 'guid'),
      title: alan(item, 'title'),
      link: alan(item, 'link'),
      description: alan(item, 'description'),
      icerik: alan(item, 'content:encoded') || alan(item, 'content'),
      pubDate: alan(item, 'pubDate') || alan(item, 'dc:date'),
    }));
  }

  const entries = [...xml.matchAll(/<entry[\s>][\s\S]*?<\/entry>/gi)];
  return entries.map(([item]) => {
    const linkMatch = item.match(/<link[^>]+href=["']([^"']+)["']/i);
    return {
      guid: alan(item, 'id'),
      title: alan(item, 'title'),
      link: linkMatch ? linkMatch[1] : alan(item, 'link'),
      description: alan(item, 'summary') || alan(item, 'content'),
      icerik: alan(item, 'content'),
      pubDate: alan(item, 'published') || alan(item, 'updated'),
    };
  });
}

export function slugify(s = '') {
  return String(s)
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}

// Katman 4 (Gemini kota planı): ücretsiz katmanda Flash günde 20 çağrı, Gemma 26B 14.400 (dakikada 16 bin token).
// Denemede (2026-10-17) Gemma denetim kararlarında Flash Lite kadar isabetliydi, puanlamada çok daha sıkıydı;
// bu yüzden yalnız evet/hayır denetimlerinde yedektir.
export const DENETIM_YEDEK_MODEL = 'gemma-4-26b-a4b-it';

// Gemini'ye istek atar, JSON şemasına uygun yanıt döner; anahtar yoksa null. Model zinciri, yeniden deneme, bütçe ve
// gölge ortak çekirdekte (istemci.mjs, yönlendirici Faz 1); burada yalnız bu sitenin imzası ve ayarı.
// denetim: evet/hayır denetim çağrısı; zincirin son halkası Gemma.
// Çıkış tavanı (19 Kasım 2026): tavansız çağrıda kendini tekrar eden yanıt 250 bin karaktere uzuyor, dil redaksiyonunu
// düşürüp turun maliyetini 2–4 katına çıkarıyordu (finfolis'te aynı ders: lib.mjs GEMINI_MAKS_CIKIS). En uzun meşru yanıt
// (iki dilli taslak) ~6K token; 16K hem onu sığdırır hem kaçak yanıtı keser. Tavana çarpan yanıt bir kez yeniden denenir.
const GEMINI_MAKS_CIKIS = Number(process.env.GEMINI_MAKS_CIKIS || 16384);

export function gemini({ prompt, schema, dusunme = 'low', denetim = false, sistem = undefined, sicaklik = 0.25, _model = null, _amac = null }) {
  return geminiCagir({ sistem, istem: prompt, sema: schema, dusunme, denetim, _model, _amac }, { sicaklik, maksCikis: GEMINI_MAKS_CIKIS, ayarAlani: 'ayar' });
}

const yamlStr = (s) => JSON.stringify(String(s ?? '').trim());

// Tek geçiş yetmez: "<<b>meta …>" içindeki <b> silinince dıştaki etiket yeniden oluşur. Metin değişmeyene kadar
// tekrarlanır; sonra kalan her etiket başına ("<!x", "<?x" gibi) boşluk eklenir: "< x" etiket sayılmaz, düz metin kalır.
export function guvenli(metin = '') {
  let ut = String(metin);
  for (let onceki; onceki !== ut; ) {
    onceki = ut;
    ut = guvenliAdim(ut);
  }
  return ut.replace(/<(?=[a-z0-9_/!?-])/gi, '< ');
}

function guvenliAdim(s) {
  return s
    .replace(/<!--[\s\S]*?(?:-->|$)/g, '')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<\/?(?:[a-z0-9_-]+|\/)[^>]*>/gi, '')
    .replace(/!\[([^\]]*)\]\((?:[^()]|\([^()]*\))*\)/g, '$1')
    .replace(/\[([^\]]*)\]\(\s*((?:[^()\s]|\([^()\s]*\))*)[^)]*\)/g, (m, txt, url) =>
      /^https:\/\/[^\s"'<>]+$/i.test(url) ? `[${txt}](${url})` : txt
    )
    // Başvuru tarzı bağlantılar ([x][r] + "[r]: adres") https-yalnız kuralını atlatır: tanımları sil, kullanımları düz metne indir.
    .replace(/^ {0,3}\[(?!\^)[^\]\n]+\]:[^\n]*$/gm, '')
    .replace(/\[([^\]]*)\]\[[^\]]*\]/g, '$1');
}

export function tipografi(metin = '', { baslik = false } = {}) {
  let ut = String(metin)
    .split('\n')
    .map((s) => s.replace(/ {2,}/g, ' ').trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (baslik) ut = ut.replace(/\s*\.$/, '').replace(/\s+/g, ' ');
  return ut;
}

export async function sonHaberler(rot, gun = 10) {
  const sinir = Date.now() - gun * 86_400_000;
  const out = [];
  for (const dil of DILLER) {
    const base = path.join(rot, 'src/content/haberler', dil);
    for (const dosya of await readdir(base).catch(() => [])) {
      if (!dosya.endsWith('.md')) continue;
      let md;
      try {
        md = await readFile(path.join(base, dosya), 'utf8');
      } catch {
        continue;
      }
      const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const al = (k) =>
        fm
          .match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]
          ?.replace(/^"(.*)"$/, '$1')
          .trim();
      const tarih = Date.parse(al('date') ?? '');
      if (!(tarih >= sinir)) continue;
      // Günlük bültenler haber değildir; bot onları yinelenen konu olarak görmesin.
      if (al('category') === 'gunluk-bulten') continue;
      out.push({
        lang: dil,
        // EN dosyası esId taşıyorsa slug TR dosyanın adıdır: iki dil aynı habere bağlanır (src/lib/es-kimlik.mjs).
        slug: dil === 'en' && al('esId') ? al('esId') : dosya.replace(/\.md$/, ''),
        date: new Date(tarih).toISOString(),
        title: al('title') ?? '',
        description: al('description') ?? '',
        bolge: al('bolge'),
      });
    }
  }
  return out;
}

/**
 * İngilizce dosya adı: İngilizce başlıktan (slugify); başlık yoksa ya da boşsa TR slug'a düşer (ad TR slug ile aynıysa
 * esId yazılmaz). EN klasöründe aynı ad varsa -2, -3… ile ayrılır; var olan haberin üstüne yazılmaz.
 * @param {string} trSlug @param {string | undefined} enBaslik @param {(ad: string) => Promise<boolean>} enVarMi
 */
export async function enSlugUret(trSlug, enBaslik, enVarMi) {
  const taban = (enBaslik && haberAdresi(tipografi(guvenli(enBaslik), { baslik: true }), { dil: 'en' })) || trSlug;
  let ad = taban;
  for (let i = 2; await enVarMi(ad); i++) ad = `${taban}-${i}`;
  return ad;
}

/**
 * İki dilde (tr, en) haber dosyalarını yazar: src/content/haberler/{tr,en}/<slug>.md.
 * TR dosyası TR başlıktan, EN dosyası EN başlıktan adlanır; adlar farklıysa iki dosyaya da `esId` (öteki dosyanın adı)
 * yazılır (src/lib/es-kimlik.mjs). Döner: TR slug (durum kayıtları, Telegram, D1 bunu kullanır).
 */
export async function ucDilliHaberYaz(rot, paket) {
  const category = KATEGORILER.includes(paket.category) ? paket.category : 'yapay-zeka';
  const dateIso = paket.date || new Date().toISOString();
  // Yeni adres kelime sınırında en çok 60 karakter, kesilirse sonda bağlaç yok (standartlar/BASLIK-VE-ADRES.md);
  // yayımlanmış adresler değişmez. slugify başka eşleştirmeler için kalır.
  const baseSlug = haberAdresi(paket.tr?.title || paket.en?.title || '', { dil: paket.tr?.title ? 'tr' : 'en' }) || 'haber';

  const trDir = path.join(rot, 'src/content/haberler/tr');
  let slug = baseSlug;
  for (let i = 2; ; i++) {
    try {
      await access(path.join(trDir, `${slug}.md`));
      slug = `${baseSlug}-${i}`;
    } catch {
      break;
    }
  }

  const enDir = path.join(rot, 'src/content/haberler/en');
  const enAd =
    paket.tr && paket.en
      ? await enSlugUret(slug, paket.en.title, (ad) => access(path.join(enDir, `${ad}.md`)).then(() => true, () => false))
      : slug;
  const dosyaAdi = { tr: slug, en: enAd };
  // Haberin altında adıyla gösterilecek medya kaynakları (src/lib/kaynak-adlari.mjs); iki dilde aynı liste.
  const kaynakAdlari = Array.isArray(paket.kaynakListesi) && paket.kaynakListesi.length
    ? gosterilecekKaynaklar(
      paket.kaynakListesi,
      DILLER.flatMap((d) => [paket[d]?.title ?? '', paket[d]?.description ?? '']),
      { gosterilmez: gizliKaynaklar({ uyar: () => {} }).gosterilmez },
    )
    : [];
  const esId = { tr: enAd !== slug ? enAd : undefined, en: enAd !== slug ? slug : undefined };

  for (const dil of DILLER) {
    const icerik = paket[dil];
    if (!icerik) continue;
    const description = tipografi(guvenli(icerik.description)).replace(/\s+/g, ' ');
    // Model gövdeyi tek blok döndürdüyse cümle sınırlarından bölünür; eş dil paragraflıysa onun oranları izlenir.
    const hamBody = tipografi(guvenli(icerik.body));
    const bolunmus = paragraflaraBol(hamBody, paragrafOranlari(paket[dil === 'tr' ? 'en' : 'tr']?.body));
    // TR ara başlıklar cümle düzenine iner; EN'de "Title Case" İngilizce başlık geleneği olduğu için dokunulmaz.
    const body = dil === 'tr' ? araBasliklariDuzenle(bolunmus, icerik.description ?? '') : bolunmus;
    // Türkçe başlıkta "Her Kelimesi Büyük" alışkanlığı cümle düzenine iner; özel adlar metinden okunur.
    const hamBaslik = tipografi(guvenli(icerik.title), { baslik: true });
    const title = dil === 'tr' ? cumleDuzeni(hamBaslik, `${description}
${body}`) : hamBaslik;
    const bolge = icerik.bolge || paket.bolge;
    // Kısa okur alanları temizlenir; kurtarılamayan alan yazılmaz (ozetAlaniTemizle, 26 Kasım 2026).
    const perspektif = ozetAlaniTemizle(icerik.perspektif || paket.perspektif);
    const why_matters = ozetAlaniTemizle(icerik.why_matters || paket.why_matters);
    const hamMaddeler = icerik.key_points || paket.key_points;
    const key_points = (Array.isArray(hamMaddeler) ? hamMaddeler : []).map((p) => ozetAlaniTemizle(p, { azami: 300, cumle: false })).filter(Boolean);
    const rakamlar = (Array.isArray(icerik.rakamlar) ? icerik.rakamlar : []).filter((r) => r?.etiket && r?.deger).slice(0, 4);

    const fm = [
      '---',
      `lang: ${dil}`,
      `title: ${yamlStr(title)}`,
      `description: ${yamlStr(description)}`,
      `category: ${category}`,
      `date: ${dateIso}`,
      esId[dil] ? `esId: ${yamlStr(esId[dil])}` : null,
      bolge ? `bolge: ${yamlStr(guvenli(bolge))}` : null,
      perspektif ? `perspektif: ${yamlStr(guvenli(perspektif))}` : null,
      why_matters ? `why_matters: ${yamlStr(guvenli(why_matters))}` : null,
      Array.isArray(key_points) && key_points.filter(Boolean).length
        ? `key_points:\n${key_points.filter(Boolean).map((p) => `  - ${yamlStr(guvenli(p))}`).join('\n')}`
        : null,
      rakamlar.length
        ? `rakamlar:\n${rakamlar.map((r) => `  - etiket: ${yamlStr(guvenli(r.etiket))}\n    deger: ${yamlStr(guvenli(r.deger))}`).join('\n')}`
        : null,
      // Kaynakların şifreli kaydı (bkz. gizli.mjs); sitede gösterilmez.
      paket.kaynakIzi ? `kaynakIzi: ${yamlStr(paket.kaynakIzi)}` : null,
      // Yalnız birincil kaynaklı haberde (resmi-kaynak.mjs): sayfanın altında ad ve bağlantı gösterilir.
      Array.isArray(paket.kaynaklar) && paket.kaynaklar.length
        ? `kaynaklar:\n${paket.kaynaklar.map((k) => `  - ad: ${yamlStr(guvenli(k.ad))}\n    url: ${yamlStr(k.url)}`).join('\n')}`
        : null,
      // Karma haber (birincil + medya kaynağı): adsız medya satırı resmî satırın yanında da kalır (src/lib/kaynak-satiri.mjs).
      paket.karmaKaynak && Array.isArray(paket.kaynaklar) && paket.kaynaklar.length ? 'karmaKaynak: true' : null,
      kaynakAdlari.length
        ? `kaynakAdlari:\n${kaynakAdlari.map((k) => `  - ad: ${yamlStr(guvenli(k.ad))}\n    url: ${yamlStr(k.url)}`).join('\n')}`
        : null,
      Number.isInteger(paket.haberDegeri) && paket.haberDegeri > 0 && paket.haberDegeri <= 100 ? `haberDegeri: ${paket.haberDegeri}` : null,
      `featured: ${Boolean(paket.featured)}`,
      `breaking: ${Boolean(paket.breaking)}`,
      `draft: ${Boolean(paket.draft)}`,
      '---',
    ].filter(Boolean);

    const langDir = path.join(rot, 'src/content/haberler', dil);
    await mkdir(langDir, { recursive: true });
    await writeFile(path.join(langDir, `${dosyaAdi[dil]}.md`), `${fm.join('\n')}\n\n${body}\n`, 'utf8');
    // Kalkan bir şeyi değiştirdiyse günlüğe tek satır (27 Kasım 2026): turda ne kadar devreye girdikleri görülsün.
    const notlar = kalkanNotlari({
      govde: [hamBody, body],
      alanlar: { perspektif: [icerik.perspektif || paket.perspektif, perspektif], why_matters: [icerik.why_matters || paket.why_matters, why_matters] },
      maddeler: [hamMaddeler, key_points],
    });
    for (const n of notlar) console.log(`kalkan: ${n} — ${dil}/${dosyaAdi[dil]}`);
  }

  return slug;
}

export const yaziKaydet = ucDilliHaberYaz;

// Yalnız dosya yoksa yedek döner. Bozuk dosyada hata verir: boş durumla başlayıp sağlam kaydın üstüne yazılmasın.
export async function jsonOku(dosya, yedek) {
  let metin;
  try {
    metin = await readFile(dosya, 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return yedek;
    throw e;
  }
  return JSON.parse(metin);
}
