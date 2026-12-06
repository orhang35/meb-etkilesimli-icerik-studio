import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CACHE_DIR = path.resolve(__dirname, '..', 'data', 'tymm-cache');
const TYMM_BASE = 'https://tymm.meb.gov.tr';

function ensureCacheDir() {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }
}

function readCache(key, maxAgeMs = 1000 * 60 * 60 * 24 * 7) {
  ensureCacheDir();
  const filePath = path.join(CACHE_DIR, `${key}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const stat = fs.statSync(filePath);
    if (Date.now() - stat.mtimeMs > maxAgeMs) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  ensureCacheDir();
  const filePath = path.join(CACHE_DIR, `${key}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function decodeHtmlEntities(str = '') {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function stripTags(html = '') {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

export const TYMM_KADEMELER = [
  {
    id: '2',
    name: 'Temel Eğitim',
    slug: 'temel-egitim',
    siniflar: [
      { id: '1', seviye: 'Okul Öncesi (36-48 Ay)', levelKey: 'ilkokul' },
      { id: '15', seviye: 'Okul Öncesi (48-60 Ay)', levelKey: 'ilkokul' },
      { id: '16', seviye: 'Okul Öncesi (60-72 Ay)', levelKey: 'ilkokul' },
      { id: '2', seviye: '1. Sınıf', levelKey: 'ilkokul' },
      { id: '3', seviye: '2. Sınıf', levelKey: 'ilkokul' },
      { id: '4', seviye: '3. Sınıf', levelKey: 'ilkokul' },
      { id: '5', seviye: '4. Sınıf', levelKey: 'ilkokul' },
      { id: '6', seviye: '5. Sınıf', levelKey: 'ortaokul' },
      { id: '7', seviye: '6. Sınıf', levelKey: 'ortaokul' },
      { id: '8', seviye: '7. Sınıf', levelKey: 'ortaokul' },
      { id: '9', seviye: '8. Sınıf', levelKey: 'ortaokul' },
      { id: '18', seviye: 'Ortaokul Seçmeli Dersler', levelKey: 'ortaokul' }
    ]
  },
  {
    id: '3',
    name: 'Ortaöğretim (Lise)',
    slug: 'ortaogretim',
    siniflar: [
      { id: '10', seviye: 'Hazırlık', levelKey: 'lise' },
      { id: '11', seviye: '9. Sınıf', levelKey: 'lise' },
      { id: '12', seviye: '10. Sınıf', levelKey: 'lise' },
      { id: '13', seviye: '11. Sınıf', levelKey: 'lise' },
      { id: '14', seviye: '12. Sınıf', levelKey: 'lise' },
      { id: '17', seviye: 'Ortaöğretim Seçmeli Dersler', levelKey: 'lise' }
    ]
  },
  {
    id: '9',
    name: 'Spor Ortaokulları',
    slug: 'spor-ortaokullari',
    siniflar: [
      { id: '6', seviye: '5. Sınıf', levelKey: 'ortaokul' },
      { id: '7', seviye: '6. Sınıf', levelKey: 'ortaokul' },
      { id: '8', seviye: '7. Sınıf', levelKey: 'ortaokul' },
      { id: '9', seviye: '8. Sınıf', levelKey: 'ortaokul' }
    ]
  },
  {
    id: '11',
    name: 'Müzik Okulları',
    slug: 'muzik-okullari',
    siniflar: [
      { id: '2', seviye: '1. Sınıf', levelKey: 'ilkokul' },
      { id: '3', seviye: '2. Sınıf', levelKey: 'ilkokul' },
      { id: '4', seviye: '3. Sınıf', levelKey: 'ilkokul' },
      { id: '5', seviye: '4. Sınıf', levelKey: 'ilkokul' },
      { id: '6', seviye: '5. Sınıf', levelKey: 'ortaokul' },
      { id: '7', seviye: '6. Sınıf', levelKey: 'ortaokul' },
      { id: '8', seviye: '7. Sınıf', levelKey: 'ortaokul' },
      { id: '9', seviye: '8. Sınıf', levelKey: 'ortaokul' }
    ]
  },
  {
    id: 'ozel',
    name: 'Özel Eğitim (BEP)',
    slug: 'ozel-egitim',
    isLocal: true,
    siniflar: [
      { id: 'oz1', seviye: '1. Kademe', levelKey: 'ozel_egitim' },
      { id: 'oz2', seviye: '2. Kademe', levelKey: 'ozel_egitim' },
      { id: 'oz3', seviye: '3. Kademe', levelKey: 'ozel_egitim' },
      { id: 'oz4', seviye: 'Bireysel Destek (BEP)', levelKey: 'ozel_egitim' }
    ]
  }
];

const LOCAL_OZEL_EGITIM = {
  dersler: [
    { id: 'oz-gyb', dersAdi: 'Günlük Yaşam Becerileri', url: 'ozel-gyb' },
    { id: 'oz-tui', dersAdi: 'Toplumsal Uyum ve İletişim', url: 'ozel-tui' },
    { id: 'oz-oy', dersAdi: 'Okuma-Yazma ve İletişim', url: 'ozel-oy' },
    { id: 'oz-mat', dersAdi: 'Temel Matematik ve Bilişsel Beceriler', url: 'ozel-mat' }
  ],
  uniteler: {
    'oz-gyb': [
      { id: 'oz-u1', title: '1. Ünite: Öz Bakım ve Kişisel Hijyen', url: 'ozel-gyb' },
      { id: 'oz-u2', title: '2. Ünite: Ev ve Okul Güvenliği', url: 'ozel-gyb' },
      { id: 'oz-u3', title: '3. Ünite: Alışveriş ve Para Kullanımı', url: 'ozel-gyb' }
    ],
    'oz-tui': [
      { id: 'oz-u4', title: '1. Ünite: Duyguları Tanıma ve İfade Etme', url: 'ozel-tui' },
      { id: 'oz-u5', title: '2. Ünite: Sosyal Kurallar ve Nezaket', url: 'ozel-tui' },
      { id: 'oz-u6', title: '3. Ünite: Trafik ve Toplumsal İşaretler', url: 'ozel-tui' }
    ],
    'oz-oy': [
      { id: 'oz-u7', title: '1. Ünite: Görsel-Kelime ve Yönerge Anlama', url: 'ozel-oy' }
    ],
    'oz-mat': [
      { id: 'oz-u8', title: '1. Ünite: Sınıflama, Eşleme ve Sayı-Miktar', url: 'ozel-mat' },
      { id: 'oz-u9', title: '2. Ünite: Saat, Zaman ve Günlük Rutinler', url: 'ozel-mat' }
    ]
  },
  kazanimlar: {
    'oz-u1': [
      'GYB.1.1. Günlük kişisel bakım ve el yıkama / diş fırçalama adımlarını doğru sırasıyla uygular.',
      'GYB.1.3. Hava durumuna ve ortama uygun giysileri seçer.'
    ],
    'oz-u2': [
      'GYB.2.3. Ev ve okul ortamındaki tehlikeli durumları ayırt eder ve güvenli davranışı seçer.',
      'GYB.2.4. Acil bir durumda kimden ve nasıl yardım isteyeceğini belirler.'
    ],
    'oz-u3': [
      'GYB.3.1. Alışverişte temel ihtiyaçlarını seçer, fiyat etiketini fark eder ve para üstü kavramını kavrar.'
    ],
    'oz-u4': [
      'TUİ.1.2. Temel duyguları (mutlu, üzgün, kızgın, şaşkın, korkmuş) durumlarla eşleştirir.',
      'TUİ.1.4. Kendi duygusunu uygun ve sakin ifadelerle anlatır.'
    ],
    'oz-u5': [
      'TUİ.2.1. Selamlaşma, teşekkür etme, özür dileme ve izin isteme ifadelerini uygun durumlarda kullanır.',
      'TUİ.2.2. Oyun ve sohbet sırasında sıra bekleme kurallarına uyar.'
    ],
    'oz-u6': [
      'TUİ.2.4. Trafik ışıkları, yaya geçidi ve temel güvenlik levhalarının anlamlarını ayırt eder.'
    ],
    'oz-u7': [
      'OY.1.1. Günlük yaşamda sık karşılaşılan nesne-kelime eşleştirmelerini yapar.',
      'OY.2.2. Tek ve iki adımlı somut yönergeleri okuyarak/dinleyerek doğru eylemi seçer.'
    ],
    'oz-u8': [
      'TM.1.1. Nesneleri renk, şekil, büyüklük ve kullanım amacına göre gruplar.',
      'TM.1.3. 1 ile 10 arasındaki sayıları nesne miktarlarıyla eşleştirir.'
    ],
    'oz-u9': [
      'TM.2.2. Sabah-öğle-akşam kavramlarını ve tam/yarım saatleri günlük rutinlerle ilişkilendirir.'
    ]
  }
};

export async function getTymmDersler(kademeId, sinifId) {
  if (kademeId === 'ozel') {
    return LOCAL_OZEL_EGITIM.dersler;
  }

  const cacheKey = `dersler_${kademeId}_${sinifId}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const url = `${TYMM_BASE}/Ders/GetDerslerBySinif?sinifId=${encodeURIComponent(sinifId)}&kademe=${encodeURIComponent(kademeId)}&programListedOnly=true`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    throw new Error(`TYMM ders listesi alınamadı (HTTP ${res.status})`);
  }
  const data = await res.json();
  const normalized = (Array.isArray(data) ? data : []).map((d) => ({
    id: String(d.id),
    dersAdi: d.dersAdi || d.title || 'Ders'
  }));

  writeCache(cacheKey, normalized);
  return normalized;
}

export async function getTymmUniteler(dersId, sinifId) {
  if (String(dersId).startsWith('oz-')) {
    return LOCAL_OZEL_EGITIM.uniteler[dersId] || [];
  }

  const cacheKey = `uniteler_${dersId}_${sinifId}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const url = `${TYMM_BASE}/Unite/GetUnitelerByDersId?dersId=${encodeURIComponent(dersId)}&sinifId=${encodeURIComponent(sinifId)}`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    throw new Error(`TYMM ünite listesi alınamadı (HTTP ${res.status})`);
  }
  const data = await res.json();
  const normalized = (Array.isArray(data) ? data : []).map((u) => ({
    id: String(u.id),
    title: u.title || 'Ünite',
    url: u.url || '',
    duzeyAd: u.duzeyAd || null
  }));

  writeCache(cacheKey, normalized);
  return normalized;
}

function extractSectionHtml(html, sectionTitle) {
  const escaped = sectionTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `<div[^>]*class="[^"]*title[^"]*"[^>]*>[\\s\\S]*?${escaped}[\\s\\S]*?<\\/div>\\s*<div[^>]*class="[^"]*content[^"]*"[^>]*>([\\s\\S]*?)<\\/div>`,
    'i'
  );
  const match = html.match(regex);
  return match ? match[1] : '';
}

function parseOutcomesFromHtml(sectionHtml) {
  if (!sectionHtml) return [];

  // Her <strong>...</strong> genellikle bir öğrenme çıktısını (ör. FB.4.1.1. ...) temsil eder
  const outcomes = [];
  const parts = sectionHtml.split(/(?=<strong[^>]*>)/i);

  for (const part of parts) {
    const strongMatch = part.match(/<strong[^>]*>([\s\S]*?)<\/strong>/i);
    if (!strongMatch) continue;

    const mainText = stripTags(strongMatch[1]);
    if (!mainText || mainText.length < 4) continue;

    const restHtml = part.slice(strongMatch.index + strongMatch[0].length);
    const components = [];
    for (const emMatch of restHtml.matchAll(/<(?:em|p|li)[^>]*>([\s\S]*?)<\/(?:em|p|li)>/gi)) {
      const text = stripTags(emMatch[1]);
      if (text && text !== mainText && !components.includes(text)) {
        components.push(text);
      }
    }

    outcomes.push({
      text: mainText,
      components: components.slice(0, 12)
    });
  }

  // Eğer <strong> yoksa paragraflardan çıkar
  if (outcomes.length === 0) {
    for (const pMatch of sectionHtml.matchAll(/<(?:p|li)[^>]*>([\s\S]*?)<\/(?:p|li)>/gi)) {
      const text = stripTags(pMatch[1]);
      if (text.length > 8) {
        outcomes.push({ text, components: [] });
      }
    }
  }

  return outcomes;
}

export async function getTymmKazanimlar(dersUrl, uniteId) {
  if (String(uniteId).startsWith('oz-')) {
    const list = LOCAL_OZEL_EGITIM.kazanimlar[uniteId] || [];
    return {
      sourceUrl: null,
      outcomes: list.map((t) => ({ text: t, components: [] })),
      keywords: '',
      contentFramework: ''
    };
  }

  const safeUniteId = String(uniteId).replace(/[^0-9]/g, '');
  const cacheKey = `kazanimlar_${safeUniteId}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const cleanSlug = String(dersUrl || '').replace(/^\/+|\/+$/g, '');
  const sourceUrl = `${TYMM_BASE}/${cleanSlug}/unite/${safeUniteId}`;

  const res = await fetch(sourceUrl);
  if (!res.ok) {
    throw new Error(`TYMM ünite sayfası alınamadı (HTTP ${res.status})`);
  }
  const html = await res.text();

  const outcomesHtml = extractSectionHtml(html, 'Öğrenme Çıktıları');
  const outcomes = parseOutcomesFromHtml(outcomesHtml);
  const keywords = stripTags(extractSectionHtml(html, 'Anahtar Kavramlar'));
  const contentFramework = stripTags(extractSectionHtml(html, 'İçerik Çerçevesi'));

  const result = {
    sourceUrl,
    outcomes,
    keywords,
    contentFramework
  };

  writeCache(cacheKey, result);
  return result;
}
