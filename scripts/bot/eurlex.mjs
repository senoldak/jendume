// EUR-Lex: AB'nin yapay zekâ mevzuatından yeni belgeler (AI Act uygulama ve yetki tüzükleri, rehberler, tebliğler,
// öneriler, Konsey sonuçları). Publications Office SPARQL ucu anahtarsızdır; seçim, belgenin Cellar'a girdiği tarihe
// (cmr:creationDate) göre yapılır, çünkü belge tarihi girişten günler, Parlamento kararlarında aylar önce olabilir.
// Lisans: data.europa.eu'da EUR-Lex veri setleri COM_REUSE (2011/833/AB yeniden kullanım kararı).

import { hentTekst, htmlMetin, USER_AGENT } from './lib.mjs';

export const SPARQL_URL = 'https://publications.europa.eu/webapi/rdf/sparql';
export const PENCERE_GUN = 7;
// Her koşuda en çok bu kadar belge metni çekilir (EUR-Lex'e kibarlık; ayda birkaç belge çıkar).
export const EN_COK_BELGE = 8;
const ICERIK_ENCOK = 7000;
const EN_AZ_METIN = 800;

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
SELECT DISTINCT ?celex ?tur ?baslik ?girdi WHERE {
  ?work cdm:resource_legal_id_celex ?celex ;
        cdm:work_has_resource-type ?tur ;
        cmr:creationDate ?girdi .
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
    tekil.set(celex, { celex, tur, baslik: String(s.baslik?.value ?? '').trim(), girdi: s.girdi?.value });
  }
  return [...tekil.values()].sort((a, b) => new Date(b.girdi) - new Date(a.girdi));
}

// ── Belge metni ve öğeler ──────────────────────────────────────────────

// Resmî Gazete (oj-*) ve Komisyon belgeleri (Normal, Titreobjet_cp…) farklı sınıflar kullanır; bütün paragraflar alınır,
// başlık şeridi, logo, not ve dipnotlar atılır.
const ATLA = /\b(oj-hd-[a-z]+|oj-note|footnote|Logo|Emission|Rfrenceinstitutionnelle)\b/i;

export function belgeMetni(html) {
  const satirlar = [];
  for (const [, nitelik, ic] of String(html ?? '').matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)) {
    const sinif = nitelik.match(/class="([^"]*)"/i)?.[1] ?? '';
    if (ATLA.test(sinif)) continue;
    const metin = htmlMetin(ic).replace(/\s+/g, ' ').trim();
    if (metin.length >= 3) satirlar.push(metin);
  }
  return satirlar.join('\n').slice(0, ICERIK_ENCOK);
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

export async function eurlexOgeleri({ simdi = new Date(), hent = fetch, metinAl = hentTekst } = {}) {
  const url = new URL(SPARQL_URL);
  url.searchParams.set('query', sorgu(gunOnce(simdi, PENCERE_GUN)));
  url.searchParams.set('format', 'application/sparql-results+json');
  const yanit = await hent(url.toString(), { headers: { Accept: 'application/sparql-results+json', 'User-Agent': USER_AGENT } });
  if (!yanit.ok) throw new Error(`EUR-Lex SPARQL ${yanit.status}`);
  const kayitlar = lesSonuclar(await yanit.json()).slice(0, EN_COK_BELGE);

  const ogeler = [];
  for (const k of kayitlar) {
    let icerik = '';
    try {
      icerik = belgeMetni(await metinAl(`https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:${k.celex}`));
    } catch (e) {
      console.warn(`  EUR-Lex ${k.celex}: metin alınamadı (${e.message}); sonraki koşuda yeniden denenecek`);
      continue;
    }
    // Başlıktan haber yazılmaz: metin yoksa öğe üretilmez, görülmüş sayılmaz ve sonraki koşuda yeniden denenir.
    if (icerik.length < EN_AZ_METIN) continue;
    ogeler.push({
      guid: `CELEX:${k.celex}`,
      title: k.baslik,
      link: `https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:${k.celex}`,
      description: `${TUR_ADI[k.tur] ?? k.tur} · EUR-Lex, ${String(k.girdi).slice(0, 10)}`,
      icerik,
      pubDate: k.girdi,
    });
  }
  return ogeler;
}
