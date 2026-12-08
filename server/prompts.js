import { getTemplateById } from '../shared/subjectTemplates.js';
import { getStageThemeById } from '../shared/stageThemes.js';
import { buildStage16x9Prompt } from './stageShell.js';
import { getSkillContextForGeneration } from './skillLoader.js';

const LEVEL_GUIDANCE = {
  ilkokul:
    'Hedef kitle İlkokul öğrencisidir (7-10 yaş). Kısa, somut, sıcak ve anlaşılır cümleler kullan. Olumlu ve cesaretlendirici geri bildirimler ver. Karmaşık terimlerden kaçın.',
  ortaokul:
    'Hedef kitle Ortaokul öğrencisidir (11-14 yaş). Açık, ilgi çekici, günlük yaşamla bağlantılı örnekler kullan. Neden-sonuç ilişkisi kurdur ve öğretici dönütler yaz.',
  lise:
    'Hedef kitle Lise öğrencisidir (15-18 yaş). Akademik doğruluğu yüksek, analiz, sentez ve eleştirel düşünme gerektiren, senaryo ve uygulama odaklı içerikler üret.',
  ozel_egitim:
    'Hedef kitle Özel Eğitim gereksinimli öğrencidir. Çok sade, tek adımlı, somut ve net yönergeler kullan. Her adımda destekleyici ipucu ve sıcak pekiştireç ver. Bilişsel yükü düşük tut, kısa ifadeler seç.'
};

const A11Y_PROFILE_GUIDANCE = {
  standart: 'Standart WCAG 2.1 AA erişilebilirlik ilkelerine uygun, net ve anlaşılır içerik üret.',
  sade_dil: 'Özel eğitim / disleksi dostu sade dil profili: Çok kısa, yalın, tek anlamlı cümleler kur; uzun paragraflardan kaçın; her adımda sıcak destekleyici dönüt ver.',
  sesli_odakli: 'Görme azlığı / ekran okuyucu odaklı profil: Görsel referanslara ("yukarıdaki mavi kutu" gibi) dayanmadan metinle her şeyi açıkça betimle, sesli okunmaya uygun akıcı cümleler yaz.',
  ileri_duzey: 'Zenginleştirilmiş / üst düzey düşünme profili: Gerçek yaşam senaryoları, çok basamaklı analiz, eleştirel düşünme ve detaylı pedagojik açıklamalar kullan.'
};

const HTML5_TYPE_GUIDES = {
  auto: 'Kazanımın doğasına en uygun etkileşimli etkinlik türünü (simülasyon, etkileşimli model, mini-oyun veya görev) kendin seç ve zengin bir deneyim üret.',
  minigame: 'Oyunlaştırılmış bir mini-oyun üret: puan sayacı, can/yıldız veya seviye ilerlemesi, eğlenceli görsel geri bildirimler ve kazanımı pekiştiren etkileşimli görevler içersin.',
  sim2d: 'Yerel Matter.js fizik kütüphanesini (<script src="/libs/matter/matter.min.js"></script>) veya HTML5 Canvas 2D kullanarak etkileşimli bir 2B simülasyon oluştur. Öğrencinin parametreleri (hız, kütle, açı, kuvvet, miktar vb.) sürgülerle (range slider) değiştirip sonucu anlık gözlemleyebileceği bir deney paneli, Başlat/Duraklat/Sıfırla butonları ve gözlem soruları ekle.',
  sim3d: 'Yerel Three.js kütüphanesini kullanarak etkileşimli bir 3B simülasyon oluştur. ZORUNLU: <script type="module"> içinde `import * as THREE from "three";` ve `import { OrbitControls } from "three/addons/controls/OrbitControls.js";` kullan (importmap sistem tarafından otomatik enjekte edilir, harici CDN yazma!). 3B sahne, ışıklandırma, OrbitControls ile döndürme/yakınlaştırma, etkileşimli parametre sürgüleri/butonları, canlı bilgi paneli ve klavye ile kontrol alternatifleri ekle.',
  content3d: 'Yerel Three.js kütüphanesini kullanarak etkileşimli bir 3B Eğitim Modeli / Keşif Sahnesi oluştur. ZORUNLU: <script type="module"> içinde `import * as THREE from "three";` ve `import { OrbitControls } from "three/addons/controls/OrbitControls.js";` kullan (CDN yazma). Kazanımla ilgili 3B nesneleri/parçaları geometrilerle oluştur, Raycaster ile tıklanabilir parçalar + erişilebilir parça seçim butonları listesi ekle; her parça seçildiğinde kamera odaklanıp o parçayı açıklasın ve sonunda kısa bir 3B keşif sorusu olsun.',
  rpg: 'RPG tarzı (görev/keşif/rol) etkileşimli bir eğitim oyunu oluştur. Karakter profili, XP/puan çubuğu, keşfedilecek konumlar/odalar, NPC diyalogları, envanter/ipucu kartları ve her durakta kazanımla ilgili görevler yer alsın.',
  ordering: 'Sıralama etkinliği oluştur: öğeleri hem sürükle-bırak hem de erişilebilir Yukarı/Aşağı ok butonlarıyla doğru sıraya dizme, "Kontrol Et" ile adım adım dönüt ve açıklama gösterme.',
  fillblank: 'Boşluk doldurma etkinliği oluştur: anlamlı metin/formül içinde boşluklar, tıklanabilir kelime havuzu (veya yazma seçeneği), ipucu ve anlık doğrulama dönütü.',
  truefalse: 'Doğru-Yanlış etkinliği oluştur: her ifadeden sonra neden doğru veya yanlış olduğunu açıklayan net pedagojik dönüt, ilerleme çubuğu ve kavram yanılgısı özeti.',
  quizshow: 'Bilgi yarışması formatında (ödül/basamak tablosu, 50:50 ve İpucu jokerleri, ses/görsel efekt hissi veren animasyonlu dönütler) heyecanlı ama erişilebilir bir yarışma oyunu üret.',
  hotspot: 'Etkileşimli işaretleme (hotspot) etkinliği oluştur: kazanımla ilgili temiz ve anlaşılır bir SVG diyagram/şema çiz, üzerinde tıklanabilir ve klavye ile odaklanılabilir numaralı noktalar olsun; hem Keşfet modu hem de "Doğru Bölgeyi Bul" görev modu ekle.',
  memory: 'Hafıza / eşleştirme kartları oyunu oluştur: kapalı kartlar (klavye + fare erişimli), çevirme animasyonu, ilişkili kavram çiftlerini eşleştirme, hamle sayacı ve eşleşince kısa açıklama gösterme.',
  wordsearch: 'Kelime avı (Word Search) bulmacası oluştur: ızgara içinde kazanımın anahtar kelimelerini yatay/dikey yerleştir, harflere tıklayarak kelime seçme, bulunan kelimenin tanımını yan panelde gösterme ve ipucu butonu ekle.',
  crossword: 'Çengel bulmaca (Crossword) oluştur: kesişen Türkçe anahtar kavramlarla geçerli bir bulmaca ızgarası, Yatay/Dikey ipuçları listesi, klavye ile harf yazma, "Harf İpucu" ve "Kontrol Et" butonları ekle.',
  chart: 'Etkileşimli grafik / veri analizi etkinliği oluştur: SVG veya Canvas üzerinde dinamik grafik (sütun, çizgi, pasta veya fonksiyon grafiği), öğrencinin verileri/değişkenleri değiştirip grafiği canlı gözlemlemesi ve veri yorumlama soruları ekle.',
  timeline: 'Etkileşimli zaman çizelgesi oluştur: olayları veya süreç aşamalarını kronolojik şerit üzerinde tıklayarak inceleme + olayları doğru tarih/sıraya yerleştirme görevi ekle.',
  anim2d: '2B Animasyonlu Anlatım (HTML5 Canvas) oluştur: konuyu 4-6 sahnede akıcı 2B Canvas çizimleri ve hareketli animasyonlarla (requestAnimationFrame) anlat. Altında Oynat/Duraklat, Önceki/Sonraki Sahne, sahne ilerleme çubuğu, Türkçe alt yazı/anlatım kutusu ve sonunda pekiştirme soruları olsun.',
  anim3d: 'Yerel Three.js ile 3B Animasyonlu Anlatım oluştur. ZORUNLU: <script type="module"> içinde `import * as THREE from "three";` ve `import { OrbitControls } from "three/addons/controls/OrbitControls.js";` kullan (CDN yazma). Konuyu 4-6 sahnede 3B nesnelerin hareketi ve yumuşak kamera geçişleriyle anlat. Oynat/Duraklat, Önceki/Sonraki Sahne, Türkçe alt yazı/anlatım paneli ve sonda kısa değerlendirme ekle.'
};

const VISUAL_STYLE_GUIDES = {
  svg_rich: `GÖRSEL VE TASARIM KALİTE STANDARDI (ZENGİN SVG İLLÜSTRASYON):
- Düz metin kutuları ve sadece emoji kullanmak KESİNLİKLE YASAKTIR!
- Duolingo, Khan Academy ve PhET kalitesinde, görsel açıdan büyüleyici ve zengin bir eğitsel deneyim tasarla.
- Her kavram kartı, nesne, karakter, sahne veya seçenek için RENKLİ, ÇOK KATMANLI, DETAYLI özel inline <svg> illüstrasyonları (viewBox tanımlı, gradyanlı, gölgeli, anlaşılır vektör çizimler) üret.
- Üstte dersin temasına uygun renkli bir görsel sahne/kahraman alanı (hero illustration) ve etkileşimli ilerleme haritası bulunsun; öğrenci görevleri çözdükçe bu görsel sahne canlansın (ör. yeni nesneler eklensin, ışıklar yansın, karakter ilerlesin).
- Doğru cevaplarda akıcı konfeti/parıltı animasyonu, kart çevirme/zıplama geçişleri (CSS transitions & keyframes) ve Web Audio API ile yumuşak ses efektleri (+ ses aç/kapa butonu) ekle.`,
  canvas_rich: `GÖRSEL VE TASARIM KALİTE STANDARDI (CANVAS & HAREKETLİ SAHNE):
- Ana etkileşim alanının merkezinde yüksek çözünürlüklü (devicePixelRatio uyumlu) canlı bir HTML5 <canvas> görsel sahnesi bulunsun.
- Nesneler, karakterler, parçacık efektleri, görsel bağlantılar ve animasyonlar requestAnimationFrame ile akıcı biçimde çizilsin.
- Düz form kutusu gibi görünmesin; gerçek bir eğitsel oyun/simülasyon arayüzü (HUD, görsel göstergeler, ses aç/kapa butonu, konfeti/efektler) kur.`,
  minimal_focus: `GÖRSEL VE TASARIM KALİTE STANDARDI (YÜKSEK ODAK / ÖZEL EĞİTİM):
- Dikkat dağıtmayan ferah boşluklar, büyük dokunma alanları, her kavram için net ve sade bir özel inline <svg> ikon/çizim ve yumuşak pozitif pekiştireçler kullan.`
};

export function buildPrompts({
  level,
  levelLabel,
  grade,
  subject,
  topic,
  outcome,
  mode,
  gameType,
  title,
  difficulty,
  itemCount = 6,
  accessibilityProfile = 'standart',
  visualStyle = 'svg_rich',
  templatePreset = 'none',
  stageTheme = 'eba_classic',
  extraNotes
}) {
  const levelGuide = LEVEL_GUIDANCE[level] || LEVEL_GUIDANCE.ortaokul;
  const a11yGuide = A11Y_PROFILE_GUIDANCE[accessibilityProfile] || A11Y_PROFILE_GUIDANCE.standart;
  const visualGuide = VISUAL_STYLE_GUIDES[visualStyle] || VISUAL_STYLE_GUIDES.svg_rich;
  const themeObj = getStageThemeById(stageTheme);
  const presetObj = templatePreset && templatePreset !== 'none' ? getTemplateById(templatePreset) : null;
  const skillContext = getSkillContextForGeneration({ gameType, visualStyle });
  const presetGuide = [
    themeObj ? `\nSEÇİLİ SAHNE ŞABLONU VE RENK TEMASI:\n${themeObj.promptGuide}\n` : '',
    presetObj ? `\n${presetObj.promptBlueprint}\n` : '',
    skillContext
  ]
    .filter(Boolean)
    .join('\n');
  const count = Math.min(12, Math.max(4, Number(itemCount) || 6));
  const difficultyText =
    difficulty === 'kolay'
      ? 'Kolay seviye (temel kavrama ve hatırlama odaklı)'
      : difficulty === 'zor'
      ? 'Zor seviye (uygulama, analiz ve problem çözme odaklı)'
      : 'Orta seviye (kavrama ve uygulama dengeli)';

  if (gameType === 'stage16x9') {
    return buildStage16x9Prompt({
      levelGuide,
      a11yGuide,
      presetGuide,
      levelLabel,
      grade,
      subject,
      topic,
      outcome,
      title,
      difficultyText,
      count,
      extraNotes
    });
  }

  if (mode === 'html5') {
    const typeGuide = HTML5_TYPE_GUIDES[gameType] || HTML5_TYPE_GUIDES.auto;
    const usesThree = ['sim3d', 'content3d', 'anim3d'].includes(gameType);
    const usesMatter = gameType === 'sim2d';

    const effectiveVisualGuide = usesThree
      ? `GÖRSEL VE TASARIM KALİTE STANDARDI (3B THREE.JS SAHNE):
- Ana odak güçlü, renkli, ışıklandırmalı (AmbientLight + DirectionalLight + PointLight) ve döndürülebilir Three.js 3B sahnesi olmalıdır.
- 3B nesneleri anlaşılır bileşik geometrilerle (Box, Sphere, Cylinder, Torus vb.) kur, parçalara belirgin renkler/materyaller ver ve seçilen parçayı vurgula.
- Kodu gereksiz yere uzatan dev SVG dizeleri yazma; sade ve temiz SVG ikonları + güçlü 3B sahne kullan. Toplam kodun tek seferde </script></body></html> ile eksiksiz bitmesini sağla.`
      : visualGuide;

    const libRule = usesThree
      ? 'Yerel Three.js kullan: `<script type="module">` içinde `import * as THREE from "three";` ve gerekirse `import { OrbitControls } from "three/addons/controls/OrbitControls.js";` yaz. KENDİ `<script type="importmap">` ETİKETİNİ KESİNLİKLE YAZMA ve harici CDN URL KULLANMA; sistem yerel importmap sağlar. 3B sahnede zengin ışıklandırma (AmbientLight + DirectionalLight + PointLight), gölgeler, CanvasTexture ile etiket/doku ve canlı görsel kalite kullan.'
      : usesMatter
      ? 'Fizik simülasyonu için istersen yerel Matter.js kullanabilirsin: `<script src="/libs/matter/matter.min.js"></script>` (global `Matter` nesnesi) veya saf HTML5 Canvas 2D kullan. Harici CDN URL KULLANMA. Canvas üzerinde renkli, etiketli ve görsel olarak zengin çizimler yap.'
      : 'Tüm CSS, inline SVG illüstrasyonları ve JS kodları aynı dosya içinde (<style> ve <script>) olmalı. Harici font, dış görsel URL veya CDN linki KULLANMA.';

    const systemPrompt = `Sen ödüllü bir eğitim teknolojileri tasarımcısı, illüstratör (SVG/Canvas/3B) ve MEB müfredat uzmanısın.
Görevin: Verilen MEB öğrenme çıktısına uygun, tamamen Türkçe, tek dosyalık, çevrimdışı çalışan, **görsel olarak son derece zengin, etkileşimli ve erişilebilir** bir HTML5 eğitsel oyun/etkinlik/simülasyon üretmek.

SEÇİLEN ETKİNLİK TÜRÜ VE TEKNİK YÖNERGE:
${typeGuide}
${presetGuide}
${effectiveVisualGuide}

ZORUNLU KURALLAR:
1. Sadece geçerli, eksiksiz bir HTML dokümanı döndür (<!DOCTYPE html> ile başla, </script></body></html> ile mutlaka eksiksiz bitir). Açıklama veya markdown yazma.
2. ${libRule}
3. BASİT VE SIRADAN YAPMA ama KODU YARIM BIRAKMA: Görsel kartlar, temiz SVG çizimleri, animasyonlu geri bildirimler ve interaktif sahne tepkileri kur; gereksiz tekrarlı kod yazmadan temiz, modüler ve tamamen çalışır JavaScript üret.
4. Erişilebilirlik zorunlu:
   - Tüm etkileşimli öğeler klavye (Tab, Enter, Space, Yön tuşları) ile kullanılabilmeli.
   - Butonlarda ve alanlarda anlamlı aria-label ve aria-live="polite" dönüt alanları olmalı.
   - Renk tek başına bilgi aktarmamalı; mutlaka metin veya simge (✓, ✕, vb.) eşlik etmeli.
5. Pedagojik olarak zengin olmalı: Kısa ve çekici giriş sahnesi, yaklaşık ${count} aşamalı/görevli/sahnelli etkileşimli akış, anlık açıklayıcı dönüt, ipucu, sonuç rozet/özet ekranı ve "Yeniden Başla" butonu içermeli.
6. ${levelGuide}
7. ${a11yGuide}`;

    const userPrompt = `Aşağıdaki bilgilere göre etkileşimli, erişilebilir bir eğitsel etkinlik oluştur:
- Kademe / Sınıf: ${levelLabel} (${grade})
- Ders: ${subject}
${topic ? `- Konu / Ünite: ${topic}` : ''}
- MEB Öğrenme Çıktısı / Kazanımı: ${outcome}
- İçerik Başlığı: ${title || `${grade} ${subject} Etkileşimli Etkinlik`}
- Zorluk: ${difficultyText}
- Hedef Görev / Öğe / Sahne Sayısı: ${count}
${extraNotes ? `- Ek Bilgiler / Süreç Bileşenleri / Notlar: ${extraNotes}` : ''}`;

    return { systemPrompt, userPrompt, expectJson: false };
  }

  // Şablon tabanlı JSON üretim
  const schemas = {
    matching: `{
  "title": "Etkinlik başlığı",
  "instructions": "Öğrenciye kısa ve anlaşılır yönerge",
  "pairs": [
    {
      "id": "p1",
      "left": "Sol kart metni (kavram, soru, olay veya işlem)",
      "right": "Sağ kart metni (tanım, cevap, sonuç veya eşlenik)",
      "hint": "Öğrenci zorlanırsa gösterilecek kısa ipucu"
    }
  ]
}
(${count} adet birbirinden net ve öğretici eşleştirme çifti üret.)`,

    grouping: `{
  "title": "Etkinlik başlığı",
  "instructions": "Öğrenciye kısa ve anlaşılır yönerge",
  "categories": [
    {
      "id": "cat1",
      "name": "Kategori adı",
      "description": "Kategorinin kısa açıklaması"
    }
  ],
  "items": [
    {
      "id": "item1",
      "text": "Sınıflandırılacak öğe veya ifade",
      "categoryId": "cat1",
      "explanation": "Bu öğenin neden bu kategoriye ait olduğuna dair kısa açıklama"
    }
  ]
}
(2 veya 3 kategori ve toplam ${count} adet sınıflandırılacak öğe üret. Her categoryId categories listesindeki bir id ile eşleşmeli.)`,

    quest: `{
  "title": "Görev oyunu başlığı",
  "instructions": "Kısa ve motive edici oyun yönergesi",
  "themeIntro": "Öğrenciyi oyuna bağlayan 1-2 cümlelik macera girişi",
  "questions": [
    {
      "id": "q1",
      "question": "Soru metni",
      "options": ["Seçenek A", "Seçenek B", "Seçenek C", "Seçenek D"],
      "correctIndex": 0,
      "hint": "Cevabı doğrudan vermeyen ama yol gösteren ipucu",
      "explanation": "Doğru cevabı açıklayan pedagojik dönüt"
    }
  ]
}
(${count} adet kaliteli soru üret. İlkokul ve Özel Eğitim için 3 seçenek, Ortaokul ve Lise için 4 seçenek kullan. correctIndex 0 tabanlı geçerli indeks olmalı.)`,

    story: `{
  "title": "Etkileşimli hikâye başlığı",
  "instructions": "Öğrenciye kısa yönerge",
  "startNodeId": "n1",
  "nodes": {
    "n1": {
      "id": "n1",
      "title": "Sahne başlığı",
      "text": "Kazanımla ilgili etkileşimli sahne metni ve karar durumu",
      "isEnding": false,
      "choices": [
        {
          "text": "1. Seçenek metni",
          "nextNodeId": "n2",
          "isOptimal": true,
          "note": "Bu seçimin neden iyi/doğru olduğuna dair kısa geri bildirim"
        },
        {
          "text": "2. Seçenek metni",
          "nextNodeId": "n3",
          "isOptimal": false,
          "note": "Bu seçimin sonucuna dair öğretici geri bildirim"
        }
      ]
    },
    "n2": {
      "id": "n2",
      "title": "Sonuç sahnesi",
      "text": "Sahne açıklaması",
      "isEnding": true,
      "endingType": "success",
      "feedback": "Kazanımı özetleyen kapanış mesajı",
      "choices": []
    }
  }
}
(Toplam ${Math.max(6, count)} sahneli, en az 2-3 karar aşamalı dallanan bir hikâye üret. Her nextNodeId mutlaka nodes içinde tanımlı olsun. Son sahnelerde isEnding: true ve endingType: "success" veya "retry" olsun.)`
  };

  const selectedSchema = schemas[gameType] || schemas.quest;

  const systemPrompt = `Sen MEB müfredatına hakim, erişilebilir ve kapsayıcı eğitim içerikleri tasarlayan uzman bir öğretim tasarımcısısın.
Görevin: Verilen MEB kazanımına göre SADECE geçerli bir JSON nesnesi döndürmek. Markdown açıklaması veya ek metin yazma.
Dil tamamen doğru, akıcı Türkçe olmalıdır.
${levelGuide}
${a11yGuide}

Döndüreceğin JSON tam olarak şu şemaya uymalıdır:
${selectedSchema}`;

  const userPrompt = `Aşağıdaki bilgilere göre eğitsel oyun içeriğini JSON olarak üret:
- Kademe / Sınıf: ${levelLabel} (${grade})
- Ders: ${subject}
${topic ? `- Konu / Ünite: ${topic}` : ''}
- MEB Kazanımı: ${outcome}
- İstenen Başlık: ${title || `${grade} ${subject} Etkinliği`}
- Zorluk: ${difficultyText}
${extraNotes ? `- Öğretmen / Özel Notu: ${extraNotes}` : ''}`;

  return { systemPrompt, userPrompt, expectJson: true };
}
