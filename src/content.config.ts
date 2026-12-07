import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { VARSAYILAN_YAZI_TURU, YAZI_TURLERI } from './lib/yazi-turu.mjs';
import { diziSemasi } from './lib/dizi.mjs';

// Düzeltme notları 1 Aralık 2026'dan önce gösterilmez (yapım aşaması, sitelerin resmî açılışı 1 Aralık; sahibinin kararı, 22 Ekim ve 1 Kasım 2026).
// Zincir de bu tarihten önce not yazmaz (mecmua yazi-isleri/guncelleme/icerik.mjs DUZELTME_ACILIS).
const DUZELTME_ACILIS = Date.parse('2026-12-01T00:00:00+03:00');
const duzeltmeKapisi = (v: string | undefined) => (Date.now() < DUZELTME_ACILIS ? undefined : v);
const categoryEnum = z.enum([
  'dunya',
  'yapay-zeka',
  'teknoloji',
  'bilim',
  'ekonomi',
  'perspektif',
  'gunluk-bulten',
]);

const haberSchema = z.object({
  lang: z.enum(['tr', 'en']),
  title: z.string().min(5),
  description: z.string().min(15),
  category: categoryEnum,
  date: z.coerce.date(),
  // Öteki dildeki dosyanın adı (.md'siz); yalnız iki dilin adresi farklıysa dolu (src/lib/es-kimlik.mjs). Yoksa kimlik aynıdır.
  esId: z.string().optional(),
  updated: z.coerce.date().optional(),
  // Yayından sonra yapılan düzeltmenin notu ("<tarih saat>: <ne düzeltildi>"); boşsa makalede hiçbir şey görünmez.
  // Not `updated`'ı değiştirmez; sahibi elle günceller.
  duzeltme: z.string().min(10).optional().transform(duzeltmeKapisi),
  // Yazı türü (bkz. src/lib/yazi-turu): haber, açıklayıcı ya da referans; yoksa haber.
  yaziTuru: z.enum(YAZI_TURLERI).default(VARSAYILAN_YAZI_TURU),
  // 'yazi-isleri': yazı işleri zincirinin yazısı (yerleştirme yazar); sayfa sonunda zincir notunu alır (src/lib/yapayzeka-notu.mjs).
  // 'ajan': çalışma oturumundaki yapay zekâ ajanlarının yazdığı, rakamları elle denetlenen yazı; yalnız `dizi` ile birlikte
  // kendi kartını alır (zincir çalışmadı, adım listesi yok). `dizi`siz 'ajan' bugünkü sıradaki notu alır.
  uretim: z.enum(['yazi-isleri', 'ajan']).optional(),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  bolge: z.string().optional(),
  perspektif: z.string().optional(),
  why_matters: z.string().optional(),
  key_points: z.array(z.string()).optional(),
  // Rakam şeridi: haberin başında en çok 4 kilit rakam; bot yalnız kaynakta doğrulananları yazar (denetci.mjs).
  rakamlar: z.array(z.object({ etiket: z.string(), deger: z.string() })).max(4).default([]),
  // Kaynakların şifreli kaydı; sitede gösterilmez (bkz. scripts/bot/gizli.mjs).
  kaynakIzi: z.string().optional(),
  // Birincil (resmî) kaynaklar: haberde kullanılan birincil kaynaklar (25 Kasım 2026'dan önce yalnız bütün kaynakları
  // birincil olan haberde doluydu); sayfanın altında gösterilir.
  kaynaklar: z.array(z.object({ ad: z.string(), url: z.string().url() })).default([]),
  // Birincil kaynağın yanında medya kaynağı da kullanıldı: adsız medya satırı resmî satırla birlikte kalır.
  karmaKaynak: z.boolean().optional(),
  // Medya kaynaklarından gösterilebilenler (src/lib/kaynak-adlari.mjs: konu uyumu + gösterilmez listesi): sayfanın altında
  // "Kaynak" bölümünde ad ve bağlantı. Boşsa adsız kaynak satırı kalır.
  kaynakAdlari: z.array(z.object({ ad: z.string(), url: z.string().url() })).default([]),
  // Botun haber değeri puanı (100 üzerinden; scripts/bot/uyarlayici.mjs). Yalnız 2 Kasım 2026'dan sonraki bot haberlerinde var.
  haberDegeri: z.number().int().min(1).max(100).optional(),
  // Yazı işleri zincirinin kaydı (mecmua onay/yerlestir.mjs kjedeKaydi; tidsrost ile aynı biçim): geri gönderme turları,
  // kaynağa karşı denetlenen iddia ve yayından önce yeniden çekilen rakam sayısı. Yayın odası sayfası okur.
  kjede: z.object({ runder: z.record(z.string(), z.number().int().min(0)), kontrollert: z.number().int().min(0), hentet: z.number().int().min(0) }).optional(),
  // Yazı dizisi (src/lib/dizi.mjs): aynı kimliği taşıyan yazılar sayfada "Dizinin yazıları" kutusunda bağlanır.
  // `ad` sayfanın dilinde; `toplam` planlanan bölüm sayısı (yoksa yayımlananlar sayılır).
  dizi: diziSemasi.optional(),
  featured: z.boolean().default(false),
  breaking: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export const collections = {
  haberler_tr: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/haberler/tr' }),
    schema: haberSchema,
  }),
  haberler_en: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/haberler/en' }),
    schema: haberSchema,
  }),
};
