// EUR-Lex: AB'nin yapay zekâ mevzuatından yeni belgeler (AI Act uygulama ve yetki tüzükleri, rehberler, tebliğler,
// öneriler, Konsey sonuçları). Publications Office SPARQL ucu anahtarsızdır; seçim, belgenin Cellar'a girdiği tarihe
// (cmr:creationDate) göre yapılır, çünkü belge tarihi girişten günler, Parlamento kararlarında aylar önce olabilir.
// Lisans: data.europa.eu'da EUR-Lex veri setleri COM_REUSE (2011/833/AB yeniden kullanım kararı).

export const SPARQL_URL = 'https://publications.europa.eu/webapi/rdf/sparql';
export const PENCERE_GUN = 7;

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
