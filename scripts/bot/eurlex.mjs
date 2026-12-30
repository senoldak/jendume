// EUR-Lex: AB'nin yapay zekâ mevzuatından yeni belgeler (AI Act uygulama ve yetki tüzükleri, rehberler, tebliğler,
// öneriler, Konsey sonuçları). Publications Office SPARQL ucu anahtarsızdır; seçim, belgenin Cellar'a girdiği tarihe
// (cmr:creationDate) göre yapılır, çünkü belge tarihi girişten günler, Parlamento kararlarında aylar önce olabilir.
// Lisans: data.europa.eu'da EUR-Lex veri setleri COM_REUSE (2011/833/AB yeniden kullanım kararı).

import { htmlMetin, USER_AGENT } from './lib.mjs';

export const SPARQL_URL = 'https://publications.europa.eu/webapi/rdf/sparql';
export const PENCERE_GUN = 7;
// Her koşuda en çok bu kadar belge metni çekilir (EUR-Lex'e kibarlık; ayda birkaç belge çıkar).
export const EN_COK_BELGE = 8;
const ICERIK_ENCOK = 7000;
// Haber yazılabilmesi için gereken düz yazı (60 karakterden uzun satırlar); numara, başlık ve içindekiler sayılmaz.
const EN_AZ_METIN = 800;
const DUZ_YAZI_SATIRI = 60;

// Haber değeri olan türler. Dışarıda: personel ilanı, çalışma belgesi, değerlendirme, konsolide metin, görüş, dava
// kaydı, düzeltme ve Parlamento kararları (EUR-Lex'e yaklaşık 5 ay geç girer).
export const TURLER = new Set(['REG', 'REG_IMPL', 'REG_DEL', 'DIR', 'DIR_IMPL', 'DIR_DEL', 'DEC', 'DEC_IMPL', 'DEC_DEL',
  'NOTICE', 'COMMUNIC', 'REPORT', 'CONCL', 'PROP_REG', 'PROP_DIR', 'PROP_DEC', 'RECO', 'WARN']);

// R(01): düzeltme; 5YYYYM…: birleşme bildirimi (NOTICE türünde gelir, EuroVoc'ta yapay zekâ etiketi taşıyabilir).
const ELENEN_CELEX = /R\(\d+\)$|^5\d{4}M/;

export function sorgu(fra) {
  return `PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
PREFIX cmr: <http://publications.europa.eu/ontology/cdm/cmr#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
SELECT DISTINCT ?celex ?tur ?baslik ?girdi ?belgeTarihi WHERE {
  ?work cdm:resource_legal_id_celex ?celex ;
        cdm:work_has_resource-type ?tur ;
        cmr:creationDate ?girdi .
  OPTIONAL { ?work cdm:work_date_document ?belgeTarihi }
  FILTER(?girdi >= "${fra}T00:00:00"^^xsd:dateTime)
  ?expr cdm:expression_belongs_to_work ?work ;
        cdm:expression_title ?baslik ;
        cdm:expression_uses_language <http://publications.europa.eu/resource/authority/language/ENG> .
  FILTER(EXISTS { ?work cdm:work_is_about_concept_eurovoc <http://eurovoc.europa.eu/3030> }
    || CONTAINS(LCASE(STR(?baslik)), "artificial intelligence") || CONTAINS(STR(?baslik), "2024/1689"))
} ORDER BY DESC(?girdi) LIMIT 100`;
}

export function lesSonuclar(json) {
  const satirlar = json?.results?.bindings;
  if (!Array.isArray(satirlar)) throw new Error('EUR-Lex: SPARQL yanıtında sonuç listesi yok');
  const tekil = new Map();
  for (const s of satirlar) {
    const celex = s.celex?.value;
    const tur = String(s.tur?.value ?? '').split('/').pop();
    if (!celex || !TURLER.has(tur) || ELENEN_CELEX.test(celex) || tekil.has(celex)) continue;
    tekil.set(celex, { celex, tur, baslik: String(s.baslik?.value ?? '').trim(), girdi: s.girdi?.value, belgeTarihi: s.belgeTarihi?.value });
  }
  return [...tekil.values()].sort((a, b) => new Date(b.girdi) - new Date(a.girdi));
}

// ── Başlık ─────────────────────────────────────────────────────────────

// Resmî başlık kalıbı (tür, numara, tarih, "Avrupa Parlamentosu ve Konseyinin", muhatap listesi) yayımlanmış haberlerle
// kelime benzerliği kurar ve belge "zaten yazıldı" diye kalıcı elenir; gruplama için yalnız konu kalır.
const AI_ACT = /Regulation \(EU\) 2024\/1689(?: \(the AI Act\))?/g;
export function kisaBaslik(baslik) {
  return String(baslik)
    .replace(/\s+/g, ' ')
    .replace(AI_ACT, 'the AI Act')
    .replace(/ of the European Parliament and of the Council/gi, '')
    .replace(/^(?:COMMUNICATION|REPORT) FROM THE COMMISSION(?: TO THE [A-Z ,]+(?:REGIONS|COMMITTEE|COUNCIL))?\s*/, '')
    .replace(/^(?:Communication from the Commission|Commission Notice)\s*[–-]\s*/i, '')
    .replace(/^(?:Commission |Council )?(?:Implementing |Delegated )?(?:Regulation|Decision|Directive|Recommendation)(?: \(EU\) \d{4}\/\d+)? of \d{1,2} \w+ \d{4}\s*/, '')
    .replace(/^Proposal for an? (?:REGULATION|DIRECTIVE|DECISION|COUNCIL [A-Z]+)\s*/, '')
    .replace(/^laying down rules for the application of (?:the )?(.+?) as regards /, '$1: ')
    .replace(/^on /, '')
    .trim();
}

// ── Belge metni ve öğeler ──────────────────────────────────────────────

// Resmî Gazete (oj-*) ve Komisyon belgeleri (Normal, Titreobjet_cp…) farklı sınıflar kullanır; bütün paragraflar alınır,
// başlık şeridi, logo, not ve dipnotlar atılır.
const ATLA = /\b(oj-hd-[a-z]+|oj-note|footnote|Logo|Emission|Rfrenceinstitutionnelle)\b/i;

export function belgeMetni(html) {
  let govde = String(html ?? '');
  govde = govde.slice(Math.max(0, govde.search(/<body\b/i)));
  govde = govde.replace(/<p\b([^>]*)>[\s\S]*?<\/p>/gi, (p, nitelik) => (ATLA.test(nitelik.match(/class="([^"]*)"/i)?.[1] ?? '') ? '' : p));
  // C serisi (rehber, bildirim, sonuç): numaralı paragraf bir tablo satırıdır, "(1)" bir hücrede, metin ötekinde.
  govde = govde.replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_, satir) =>
    `<p>${[...satir.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((h) => htmlMetin(h[1]).replace(/\s+/g, ' ').trim()).filter(Boolean).join(' ')}</p>`);
  // İçindekiler: başlık satırı ve sayfa numarasıyla biten numaralı başlıklar (C serisi rehberlerde 7000 karakteri doldurur).
  const satirlar = htmlMetin(govde).split('\n').map((l) => l.replace(/\s+/g, ' ').trim())
    .filter((l) => l.length >= 3 && !/^(?:Table of )?Contents$/i.test(l) && !/^\d+(?:\.\d+)*\.? .+ \d{1,3}$/.test(l));
  return satirlar.join('\n').slice(0, ICERIK_ENCOK);
}

// Metin Yayın Ofisi'nin Cellar'ından içerik anlaşmasıyla alınır: eur-lex.europa.eu otomatik isteklere AWS WAF sınaması
// (HTTP 202, boş gövde) döndürür; Cellar aynı belgeyi 303 ile XHTML'e yönlendirir. Birden çok dosyalı işlemlerde Cellar
// 300 Multiple Choices ile DOC_n listesi verebilir; fetch 300'ü izlemediği için ilk DOC bağlantısı izlenir.
const DOC_BAGLANTISI = /https?:\/\/publications\.europa\.eu\/resource\/cellar\/[^"'<>\s]+\/DOC_\d+/;

export async function belgeAl(celex, { hent = fetch } = {}) {
  const al = (url) => hent(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/xhtml+xml, text/html;q=0.9', 'Accept-Language': 'eng' },
    redirect: 'follow',
    signal: AbortSignal.timeout(30_000),
  });
  let r = await al(`http://publications.europa.eu/resource/celex/${encodeURIComponent(celex)}`);
  if (r.status === 300) {
    const doc = (await r.text()).match(DOC_BAGLANTISI)?.[0];
    if (!doc) throw new Error(`EUR-Lex ${celex}: Cellar 300, DOC bağlantısı yok`);
    r = await al(doc);
  }
  // Hata yanıtının gövdesi okunmadan bırakılmaz (bağlantı açık kalmasın).
  if (!r.ok) {
    await r.body?.cancel?.();
    throw new Error(`EUR-Lex ${celex}: Cellar HTTP ${r.status}`);
  }
  const tur = r.headers?.get?.('content-type') ?? '';
  if (!/html/i.test(tur)) {
    await r.body?.cancel?.();
    throw new Error(`EUR-Lex ${celex}: beklenmeyen içerik türü ${tur || '(yok)'}`);
  }
  const metin = await r.text();
  if (!metin.trim()) throw new Error(`EUR-Lex ${celex}: boş gövde`);
  return metin;
}

const TUR_ADI = {
  REG: 'Regulation', REG_IMPL: 'Commission implementing regulation', REG_DEL: 'Commission delegated regulation',
  DIR: 'Directive', DIR_IMPL: 'Implementing directive', DIR_DEL: 'Delegated directive',
  DEC: 'Decision', DEC_IMPL: 'Commission implementing decision', DEC_DEL: 'Commission delegated decision',
  NOTICE: 'Commission notice', COMMUNIC: 'Commission communication', REPORT: 'Commission report',
  CONCL: 'Council conclusions', PROP_REG: 'Proposal for a regulation', PROP_DIR: 'Proposal for a directive',
  PROP_DEC: 'Proposal for a decision', RECO: 'Recommendation', WARN: 'Warning',
};

const gunOnce = (simdi, n) => new Date(simdi.getTime() - n * 864e5).toISOString().slice(0, 10);

const duzYazi = (metin) => metin.split('\n').filter((l) => l.length >= DUZ_YAZI_SATIRI).join('').length;

/**
 * @param {{ simdi?: Date, hent?: typeof fetch, metinAl?: (celex: string) => Promise<string>, goruldu?: (guid: string) => boolean }} p
 *   goruldu: karara bağlanmış belge metni yeniden çekilmez; öğesi metinsiz döner (kayıt tutarlılığı için).
 */
export async function eurlexOgeleri({ simdi = new Date(), hent = fetch, metinAl = belgeAl, goruldu = () => false } = {}) {
  const url = new URL(SPARQL_URL);
  url.searchParams.set('query', sorgu(gunOnce(simdi, PENCERE_GUN)));
  url.searchParams.set('format', 'application/sparql-results+json');
  const yanit = await hent(url.toString(), {
    headers: { Accept: 'application/sparql-results+json', 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(30_000),
  });
  if (!yanit.ok) throw new Error(`EUR-Lex SPARQL ${yanit.status}`);
  const kayitlar = lesSonuclar(await yanit.json());

  const ogeler = [];
  let cekilen = 0;
  for (const k of kayitlar) {
    const guid = `CELEX:${k.celex}`;
    const tarih = k.belgeTarihi || k.girdi;
    const oge = {
      guid,
      title: kisaBaslik(k.baslik),
      link: `https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:${encodeURIComponent(k.celex)}`,
      description: `${TUR_ADI[k.tur] ?? k.tur} · EUR-Lex, ${String(tarih).slice(0, 10)} · ${k.baslik}`,
      pubDate: tarih,
    };
    if (goruldu(guid)) {
      ogeler.push(oge);
      continue;
    }
    if (cekilen >= EN_COK_BELGE) continue;
    cekilen++;
    let icerik = '';
    try {
      icerik = belgeMetni(await metinAl(k.celex));
    } catch (e) {
      console.warn(`  EUR-Lex ${k.celex}: metin alınamadı (${e.message}); sonraki koşuda yeniden denenecek`);
      continue;
    }
    // Başlıktan haber yazılmaz: metin yoksa öğe üretilmez, görülmüş sayılmaz ve sonraki koşuda yeniden denenir.
    if (duzYazi(icerik) < EN_AZ_METIN) {
      console.warn(`  EUR-Lex ${k.celex}: metin çok kısa (${duzYazi(icerik)} karakter düz yazı); sonraki koşuda yeniden denenecek`);
      continue;
    }
    ogeler.push({ ...oge, icerik });
  }
  return ogeler;
}
