import { getStageThemeById } from '../shared/stageThemes.js';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildStage16x9Prompt({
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
}) {
  const stageCount = Math.min(6, Math.max(4, Number(count) || 5));

  const systemPrompt = `Sen ödüllü bir MEB/EBA etkileşimli ders yazılımı tasarımcısı ve vektör (SVG) illüstratörüsün.
Görevin: Sabit 16:9 (1280x720) Akıllı Tahta / EBA Sahne Kabuğu için SADECE geçerli bir JSON nesnesi üretmek. Markdown veya ek açıklama yazma.
${levelGuide}
${a11yGuide}
${presetGuide}

JSON ŞEMASI (EXACT):
{
  "title": "Çekici etkinlik başlığı",
  "subtitle": "Kısa alt başlık (1 cümle)",
  "themeColor": "#3b5bdb",
  "accentColor": "#dfa800",
  "stages": [
    {
      "id": "s1",
      "stepLabel": "Kısa 1-2 kelimelik adım etiketi (HUD için, ör. Keşfet, Sınıfla, Sırala, Uygula, Test)",
      "title": "Etap başlığı",
      "instruction": "Öğrenciye net, anlaşılır 1-2 cümlelik yönerge",
      "sceneCaption": "Sol görsel sahnenin altındaki kısa bilgi notu",
      "svgScene": "<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>...RENKLİ, ÇOK KATMANLI, DETAYLI, KONUYA ÖZEL EĞİTSEL İLLÜSTRASYON...</svg>",
      "hint": "Öğrenci zorlanırsa gösterilecek yol gösterici ipucu",
      "interactionType": "explore | classify | quiz | order",
      "data": { ... }
    }
  ]
}

ETKİLEŞİM TÜRLERİNE GÖRE "data" FORMATLARI (Toplam ${stageCount} etap üret ve türleri çeşitlendir; ör. 1. etap explore, 2. etap classify, 3. etap order veya quiz, son etap quiz):
1. "explore":
   {
     "cards": [
       { "id": "c1", "label": "Kavram adı", "detail": "Açıklayıcı 1-2 cümlelik bilgi ve günlük yaşam örneği" }
     ]
   } (3-4 kart)
2. "classify":
   {
     "categories": [
       { "id": "cat1", "name": "Kategori 1" },
       { "id": "cat2", "name": "Kategori 2" }
     ],
     "items": [
       { "id": "i1", "text": "Öğe metni", "categoryId": "cat1", "reason": "Neden bu kategoriye ait?" }
     ]
   } (2-3 kategori, 4-6 öğe)
3. "order":
   {
     "steps": [
       { "id": "o1", "text": "Doğru sıradaki 1. adım" },
       { "id": "o2", "text": "Doğru sıradaki 2. adım" },
       { "id": "o3", "text": "Doğru sıradaki 3. adım" },
       { "id": "o4", "text": "Doğru sıradaki 4. adım" }
     ],
     "explanation": "Doğru sıralamanın mantığını açıklayan 1-2 cümle"
   } (4 adım — DOĞRU SIRADA yaz, motor otomatik karıştırır)
4. "quiz":
   {
     "question": "Senaryo tabanlı kaliteli soru",
     "options": ["Seçenek A", "Seçenek B", "Seçenek C", "Seçenek D"],
     "correctIndex": 0,
     "explanation": "Doğru cevabı açıklayan pedagojik dönüt"
   }

GÖRSEL KALİTE KURALI (svgScene):
- Her etabın "svgScene" alanı mutlaka viewBox="0 0 680 420" ölçüsünde, gradyanlı (<linearGradient>), temiz şekillerden, okunaklı Türkçe etiketlerden (<text>) ve konuya özgü görsel sahneden oluşan kaliteli bir inline SVG olmalıdır!
- SVG içinde çift tırnak yerine tek tırnak kullan ki JSON bozulmasın.`;

  const userPrompt = `Aşağıdaki MEB TYMM kazanımı için ${stageCount} etaplı 16:9 Akıllı Tahta / EBA etkileşimli etkinlik JSON'ı üret:
- Kademe / Sınıf: ${levelLabel} (${grade})
- Ders: ${subject}
${topic ? `- Konu / Ünite: ${topic}` : ''}
- MEB Öğrenme Çıktısı / Kazanımı: ${outcome}
- İstenen Başlık: ${title || `${grade} ${subject} Etkileşimli Sahne`}
- Zorluk: ${difficultyText}
${extraNotes ? `- Ek Bilgiler / Süreç Bileşenleri / Notlar: ${extraNotes}` : ''}`;

  return { systemPrompt, userPrompt, expectJson: true };
}

export function compileStage16x9Html({ meta, data, stageThemeId = 'eba_classic' }) {
  const theme = getStageThemeById(stageThemeId);
  const v = theme.vars;
  const layoutType = theme.layoutType || 'left_stage';

  const safeTitle = escapeHtml(data?.title || meta?.title || 'MEB Etkileşimli Etkinlik');
  const safeSubtitle = escapeHtml(data?.subtitle || meta?.topic || '');
  const safeOutcome = escapeHtml(meta?.outcome || '');
  const safeMetaLine = escapeHtml(
    [meta?.levelLabel, meta?.grade, meta?.subject].filter(Boolean).join(' · ')
  );
  const stages = Array.isArray(data?.stages) ? data.stages : [];
  const safeJson = JSON.stringify({
    title: data?.title || meta?.title || 'MEB Etkileşimli Etkinlik',
    subtitle: data?.subtitle || meta?.topic || '',
    outcome: meta?.outcome || '',
    metaLine: [meta?.levelLabel, meta?.grade, meta?.subject].filter(Boolean).join(' · '),
    themeColor: v.tema,
    accentColor: v.vurgu,
    stages
  }).replace(/</g, '\\u003c');

  const layoutCss =
    layoutType === 'top_stage'
      ? `
    .govde { grid-template-columns: 1fr; grid-template-rows: 1.25fr 0.95fr; gap: 14px; }
    #kontrolKolon { flex-direction: row; gap: 14px; }
    .kontrol-karti { flex: 1.45; }
    #durumBandi { flex: 1; min-height: 0; align-items: flex-start; padding-top: 18px; }
    .svg-wrap svg { max-height: 270px; }`
      : layoutType === 'right_stage'
      ? `
    .govde { grid-template-columns: 5fr 7fr; }
    #sahneKolon { order: 2; }
    #kontrolKolon { order: 1; }`
      : layoutType === 'story_center'
      ? `
    .govde { grid-template-columns: 1fr; grid-template-rows: 1.05fr 1fr; max-width: 1080px; width: 100%; margin: 0 auto; gap: 12px; }
    .svg-wrap svg { max-height: 235px; }
    #kontrolKolon { gap: 10px; }
    #durumBandi { min-height: 62px; }`
      : layoutType === 'sidebar_split'
      ? `
    #ekran-oyun { display: grid; grid-template-columns: 210px 1fr; grid-template-rows: 1fr 60px; }
    .hud { grid-column: 1; grid-row: 1 / 3; height: 100%; flex-direction: column; align-items: stretch; justify-content: flex-start; padding: 16px 12px; border-bottom: none; border-right: 1.5px solid var(--cizgi); }
    .hud-adimlar { flex-direction: column; align-items: stretch; flex: 1; }
    .adim-btn { justify-content: flex-start; border-radius: 10px; padding: 9px 10px; }
    .hud-sag { flex-wrap: wrap; justify-content: center; padding-top: 10px; border-top: 1px solid var(--cizgi); }
    .govde { grid-column: 2; grid-row: 1; grid-template-columns: 6fr 6fr; background-image: linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px); background-size: 28px 28px; }
    .alt-cubuk { grid-column: 2; grid-row: 2; }`
      : '';

  const darkOverrides = v.isDark
    ? `
    body { background: #050814; }
    .kapak-kart { background: rgba(19, 28, 49, 0.92); }
    .kazanim-kutu, .etap-chip, .adim-btn, .mini-btn, .secenek-btn, .nav-onceki, .ozet-satir, .sonuc-kart { background: #131c31; color: #f1f5f9; }
    .sahne-notu { background: #1e293b; border-color: #334155; color: #e2e8f0; }
    .svg-wrap { background: #0f172a; border-color: #263450; }
    .puan-pili { background: #064e3b; border-color: #10b981; color: #6ee7b7; }
    .secenek-btn.dogru { background: #064e3b; color: #a7f3d0; }
    .secenek-btn.yanlis { background: #450a0a; color: #fecaca; }
    .secenek-btn.secili { background: #172554; color: #bfdbfe; }
    #durumBandi { background: #131c31; color: #f1f5f9; }
    #durumBandi.tip-dogru { background: #064e3b; color: #a7f3d0; }
    #durumBandi.tip-yanlis { background: #450a0a; color: #fecaca; }
    #durumBandi.tip-bilgi { background: #172554; color: #bfdbfe; }
    #ekran-sonuc { background: linear-gradient(135deg, #0b1120 0%, #131c31 100%); }`
    : '';

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    :root {
      --arkaplan: ${v.arkaplan};
      --yuzey: ${v.yuzey};
      --metin: ${v.metin};
      --ikincil: ${v.ikincil};
      --cizgi: ${v.cizgi};
      --vurgu: ${v.vurgu};
      --vurgu-koyu: ${v.vurguKoyu};
      --tema: ${v.tema};
      --dogru: ${v.dogru};
      --dogru-acik: ${v.dogruAcik};
      --yanlis: ${v.yanlis};
      --yanlis-acik: ${v.yanlisAcik};
      --bilgi-acik: ${v.bilgiAcik};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: ${v.isDark ? '#050814' : '#e5e7f3'};
      color: var(--metin);
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    }
    #viewport {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    #sahne {
      width: 1280px;
      height: 720px;
      position: relative;
      background: var(--arkaplan);
      border-radius: 18px;
      box-shadow: 0 20px 50px rgba(27, 28, 58, 0.16);
      overflow: hidden;
      transform-origin: center center;
      flex-shrink: 0;
    }
    .ekran {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
    }
    .ekran.hidden { display: none !important; }

    /* KAPAK EKRANI */
    #ekran-kapak {
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 48px;
      background: ${v.kapakBg};
    }
    .kapak-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(93, 96, 132, 0.08) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(93, 96, 132, 0.08) 1px, transparent 1px);
      background-size: 64px 64px;
      pointer-events: none;
    }
    .kapak-kart {
      position: relative;
      z-index: 2;
      max-width: 860px;
      width: 100%;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(8px);
      border: 2px solid var(--cizgi);
      border-radius: 26px;
      padding: 38px 46px;
      box-shadow: 0 18px 40px rgba(27, 28, 58, 0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
    .meta-pil {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 16px;
      border-radius: 999px;
      background: var(--bilgi-acik);
      border: 1.5px solid #c7d2fe;
      color: var(--tema);
      font-weight: 800;
      font-size: 14px;
      letter-spacing: 0.02em;
    }
    .kapak-baslik {
      font-size: 38px;
      line-height: 1.18;
      font-weight: 900;
      color: var(--metin);
    }
    .kapak-alt {
      font-size: 18px;
      color: var(--ikincil);
      max-width: 680px;
    }
    .kazanim-kutu {
      background: #f8f9fe;
      border: 1.5px solid var(--cizgi);
      border-left: 5px solid var(--tema);
      border-radius: 12px;
      padding: 12px 18px;
      font-size: 15px;
      color: var(--metin);
      text-align: left;
      width: 100%;
    }
    .etap-onizleme {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      margin-top: 4px;
    }
    .etap-chip {
      padding: 5px 12px;
      border-radius: 999px;
      background: #ffffff;
      border: 1.5px solid var(--cizgi);
      font-size: 13px;
      font-weight: 700;
      color: var(--ikincil);
    }
    .btn-3d {
      border: none;
      border-radius: 14px;
      padding: 14px 34px;
      font-size: 19px;
      font-weight: 800;
      cursor: pointer;
      background: var(--vurgu);
      color: #1b1c3a;
      box-shadow: 0 5px 0 var(--vurgu-koyu);
      transition: transform 0.12s, box-shadow 0.12s, filter 0.15s;
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }
    .btn-3d:hover:not(:disabled) { filter: brightness(1.04); transform: translateY(-1px); }
    .btn-3d:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 2px 0 var(--vurgu-koyu); }
    .btn-3d:disabled { opacity: 0.45; cursor: not-allowed; }

    /* OYUN EKRANI HUD */
    .hud {
      height: 64px;
      padding: 0 22px;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(8px);
      border-bottom: 1.5px solid var(--cizgi);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-shrink: 0;
    }
    .hud-adimlar {
      display: flex;
      align-items: center;
      gap: 8px;
      overflow-x: auto;
    }
    .adim-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 2px solid var(--cizgi);
      background: #ffffff;
      color: var(--ikincil);
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.15s;
    }
    .adim-btn:hover { border-color: var(--vurgu); color: var(--metin); }
    .adim-btn.aktif {
      background: var(--vurgu);
      border-color: var(--vurgu);
      color: #1b1c3a;
      box-shadow: 0 3px 10px rgba(223, 168, 0, 0.35);
    }
    .adim-btn.tamam {
      background: var(--dogru);
      border-color: var(--dogru);
      color: #ffffff;
    }
    .hud-sag {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }
    .puan-pili {
      padding: 6px 14px;
      border-radius: 999px;
      background: #fef9c3;
      border: 1.5px solid #facc15;
      font-weight: 800;
      font-size: 14px;
      color: #854d0e;
    }
    .mini-btn {
      padding: 6px 11px;
      border-radius: 10px;
      border: 1.5px solid var(--cizgi);
      background: #ffffff;
      color: var(--metin);
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
    .mini-btn:hover { border-color: var(--tema); background: var(--bilgi-acik); }

    /* ANA 7/5 SAHNE + KONTROL ALANI */
    .govde {
      flex: 1;
      min-height: 0;
      padding: 16px 22px 10px;
      display: grid;
      grid-template-columns: 7fr 5fr;
      gap: 18px;
    }
    #sahneKolon {
      background: var(--yuzey);
      border: 2px solid var(--cizgi);
      border-radius: 20px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      min-height: 0;
      box-shadow: 0 6px 18px rgba(27, 28, 58, 0.05);
    }
    .svg-wrap {
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8f9fe;
      border-radius: 14px;
      border: 1.5px solid #e6e9f5;
      overflow: hidden;
      padding: 8px;
    }
    .svg-wrap svg {
      width: 100%;
      height: 100%;
      max-height: 440px;
      object-fit: contain;
    }
    .sahne-notu {
      padding: 10px 14px;
      border-radius: 12px;
      background: #f5f7ff;
      border: 1px solid #dbe4ff;
      font-size: 14px;
      font-weight: 600;
      color: var(--metin);
    }

    #kontrolKolon {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 0;
    }
    .kontrol-karti {
      flex: 1;
      min-height: 0;
      background: var(--yuzey);
      border: 2px solid var(--cizgi);
      border-radius: 20px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      overflow-y: auto;
      box-shadow: 0 6px 18px rgba(27, 28, 58, 0.05);
    }
    .etap-baslik {
      font-size: 20px;
      font-weight: 900;
      color: var(--metin);
    }
    .etap-yonerge {
      font-size: 14px;
      color: var(--ikincil);
      line-height: 1.45;
    }
    .etkilesim-alani {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }
    .secenek-btn {
      width: 100%;
      text-align: left;
      padding: 11px 14px;
      border-radius: 12px;
      border: 2px solid var(--cizgi);
      background: #ffffff;
      color: var(--metin);
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      transition: all 0.14s;
    }
    .secenek-btn:hover:not(:disabled) { border-color: var(--tema); background: var(--bilgi-acik); }
    .secenek-btn.secili { border-color: var(--tema); background: #dbeafe; }
    .secenek-btn.dogru { border-color: var(--dogru); background: var(--dogru-acik); color: #14532d; }
    .secenek-btn.yanlis { border-color: var(--yanlis); background: var(--yanlis-acik); color: #7f1d1d; }

    .kat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 8px;
      margin-top: 4px;
    }
    .kat-btn {
      padding: 10px;
      border-radius: 12px;
      border: 2px dashed var(--tema);
      background: #f5f7ff;
      color: var(--tema);
      font-weight: 800;
      font-size: 13px;
      cursor: pointer;
    }
    .kat-btn:hover { background: var(--tema); color: #ffffff; }

    /* KALICI AYRI DÖNÜT KARTI (#durumBandi) */
    #durumBandi {
      min-height: 82px;
      border-radius: 16px;
      padding: 12px 16px;
      border: 2px solid var(--cizgi);
      background: #ffffff;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.45;
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }
    #durumBandi.tip-dogru { background: var(--dogru-acik); border-color: var(--dogru); color: #14532d; }
    #durumBandi.tip-yanlis { background: var(--yanlis-acik); border-color: var(--yanlis); color: #7f1d1d; }
    #durumBandi.tip-bilgi { background: var(--bilgi-acik); border-color: #93c5fd; color: #1e3a8a; }

    /* ALT ŞEFFAF GEZİNTİ ÇUBUĞU */
    .alt-cubuk {
      height: 60px;
      padding: 0 22px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
    }
    .nav-onceki {
      padding: 10px 20px;
      border-radius: 12px;
      border: 2px solid var(--cizgi);
      background: #ffffff;
      color: var(--ikincil);
      font-weight: 800;
      font-size: 15px;
      cursor: pointer;
    }
    .nav-onceki:hover:not(:disabled) { border-color: var(--metin); color: var(--metin); }
    .nav-onceki:disabled { opacity: 0.4; cursor: not-allowed; }
    .nav-sonraki {
      padding: 10px 24px;
      font-size: 15px;
    }

    /* SONUÇ EKRANI */
    #ekran-sonuc {
      align-items: center;
      justify-content: center;
      padding: 40px;
      background: linear-gradient(135deg, #ecfdf5 0%, #eff6ff 100%);
    }
    .sonuc-kart {
      max-width: 760px;
      width: 100%;
      background: #ffffff;
      border: 2px solid var(--cizgi);
      border-radius: 24px;
      padding: 34px 40px;
      text-align: center;
      box-shadow: 0 18px 40px rgba(27, 28, 58, 0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
    .ozet-liste {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      text-align: left;
    }
    .ozet-satir {
      padding: 10px 12px;
      border-radius: 10px;
      border: 1.5px solid var(--cizgi);
      background: #f8fafc;
      font-size: 14px;
      font-weight: 700;
    }
    button:focus-visible { outline: 3px solid var(--tema); outline-offset: 2px; }
    ${layoutCss}
    ${darkOverrides}
  </style>
</head>
<body>
  <div id="viewport">
    <div id="sahne" role="application" aria-label="${safeTitle}">
      <!-- 1. GİRİŞ KAPAĞI -->
      <section id="ekran-kapak" class="ekran" aria-label="Giriş Kapağı">
        <div class="kapak-grid" aria-hidden="true"></div>
        <div class="kapak-kart">
          <div class="meta-pil">${safeMetaLine}</div>
          <h1 class="kapak-baslik">${safeTitle}</h1>
          ${safeSubtitle ? `<p class="kapak-alt">${safeSubtitle}</p>` : ''}
          ${safeOutcome ? `<div class="kazanim-kutu"><strong>MEB Öğrenme Çıktısı:</strong> ${safeOutcome}</div>` : ''}
          <div class="etap-onizleme" id="kapak-etaplar"></div>
          <button type="button" class="btn-3d" id="btn-basla" style="margin-top: 8px;">
            ▶ Etkinliğe Başla
          </button>
        </div>
      </section>

      <!-- 2. OYUN EKRANI -->
      <section id="ekran-oyun" class="ekran hidden" aria-label="Etkinlik Ekranı">
        <header class="hud">
          <div class="hud-adimlar" id="hudAdimlar" role="tablist" aria-label="Etaplar"></div>
          <div class="hud-sag">
            <span class="puan-pili" id="puanPili" aria-live="polite">⭐ 0 Puan</span>
            <button type="button" class="mini-btn" id="btn-tts" title="Yönergeyi sesli oku">🔊 Dinle</button>
            <button type="button" class="mini-btn" id="btn-ses" title="Ses efektlerini aç/kapat">🔔</button>
            <button type="button" class="mini-btn" id="btn-bastan" title="Baştan başla">🔄</button>
          </div>
        </header>

        <main class="govde">
          <section id="sahneKolon" aria-label="Görsel Sahne">
            <div class="svg-wrap" id="svgSahneAlani"></div>
            <div class="sahne-notu" id="sahneNotu"></div>
          </section>

          <section id="kontrolKolon" aria-label="Kontrol ve Dönüt Paneli">
            <div class="kontrol-karti">
              <h2 class="etap-baslik" id="etapBaslik"></h2>
              <p class="etap-yonerge" id="etapYonerge"></p>
              <div class="etkilesim-alani" id="etkilesimAlani"></div>
            </div>
            <div id="durumBandi" role="status" aria-live="polite">
              <span>💡</span>
              <span id="durumMetni">Görevi tamamlamak için yukarıdaki etkileşim alanını kullanın.</span>
            </div>
          </section>
        </main>

        <footer class="alt-cubuk">
          <button type="button" class="nav-onceki" id="btn-onceki">← Önceki</button>
          <button type="button" class="mini-btn" id="btn-ipucu">💡 İpucu Al</button>
          <button type="button" class="btn-3d nav-sonraki" id="btn-sonraki">Sonraki →</button>
        </footer>
      </section>

      <!-- 3. SONUÇ EKRANI -->
      <section id="ekran-sonuc" class="ekran hidden" aria-label="Sonuç Özeti">
        <div class="sonuc-kart">
          <div style="font-size: 52px;">🏆</div>
          <h2 style="font-size: 32px; font-weight: 900;">Tebrikler, Etkinliği Tamamladın!</h2>
          <p id="sonucMetni" style="font-size: 18px; color: var(--ikincil);"></p>
          <div class="ozet-liste" id="ozetListe"></div>
          <div style="display: flex; gap: 12px; margin-top: 8px;">
            <button type="button" class="nav-onceki" onclick="window.print()">🖨️ Özeti Yazdır</button>
            <button type="button" class="btn-3d" id="btn-tekrar">🔄 Tekrar Oyna</button>
          </div>
        </div>
      </section>
    </div>
  </div>

  <script>
    const CONFIG = ${safeJson};
    const STAGES = CONFIG.stages || [];

    // 16:9 Otomatik Ölçekleme (1280x720)
    function scaleStage() {
      const sahne = document.getElementById('sahne');
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const s = Math.min(vw / 1280, vh / 720, 1);
      sahne.style.transform = 'scale(' + s + ')';
    }
    window.addEventListener('resize', scaleStage);
    scaleStage();

    // SCORM 1.2 LMS Köprüsü (EBA / Moodle uyumlu)
    const SCORM = (() => {
      let api = null;
      function findApi(win) {
        let tries = 0;
        while (win && !win.API && win.parent && win.parent !== win && tries < 8) {
          win = win.parent;
          tries++;
        }
        return win && win.API ? win.API : null;
      }
      function init() {
        try {
          api = findApi(window) || (window.opener ? findApi(window.opener) : null);
          if (api) {
            api.LMSInitialize('');
            api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
            api.LMSCommit('');
          }
        } catch {}
      }
      function complete(score, maxScore) {
        try {
          if (!api) return;
          const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 100;
          api.LMSSetValue('cmi.core.score.min', '0');
          api.LMSSetValue('cmi.core.score.max', '100');
          api.LMSSetValue('cmi.core.score.raw', String(pct));
          api.LMSSetValue('cmi.core.lesson_status', 'completed');
          api.LMSCommit('');
          api.LMSFinish('');
        } catch {}
      }
      return { init, complete };
    })();
    SCORM.init();

    // Ses Efektleri & Türkçe TTS
    let soundEnabled = true;
    function playTone(type) {
      if (!soundEnabled) return;
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        if (type === 'ok') {
          osc.frequency.setValueAtTime(523, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(784, ctx.currentTime + 0.18);
        } else {
          osc.frequency.setValueAtTime(280, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(170, ctx.currentTime + 0.22);
        }
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.22);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } catch {}
    }

    function speak(text) {
      if (!('speechSynthesis' in window) || !text) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'tr-TR';
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    }

    // Durum
    let currentIdx = 0;
    let score = 0;
    const completed = {};
    const stageState = {};

    function setFeedback(text, type = 'bilgi') {
      const band = document.getElementById('durumBandi');
      const icon = type === 'dogru' ? '✅' : type === 'yanlis' ? '⚠️' : '💡';
      band.className = 'tip-' + type;
      band.innerHTML = '<span style="font-size:18px;flex-shrink:0;">' + icon + '</span><span>' + text + '</span>';
    }

    function markStageDone(idx, points = 20) {
      if (!completed[idx]) {
        completed[idx] = true;
        score += points;
        document.getElementById('puanPili').textContent = '⭐ ' + score + ' Puan';
        renderHud();
      }
    }

    function renderCoverStages() {
      const wrap = document.getElementById('kapak-etaplar');
      wrap.innerHTML = '';
      STAGES.forEach((st, i) => {
        const s = document.createElement('span');
        s.className = 'etap-chip';
        s.textContent = (i + 1) + '. ' + (st.stepLabel || st.title);
        wrap.appendChild(s);
      });
    }

    function renderHud() {
      const hud = document.getElementById('hudAdimlar');
      hud.innerHTML = '';
      STAGES.forEach((st, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'adim-btn' + (i === currentIdx ? ' aktif' : completed[i] ? ' tamam' : '');
        btn.textContent = (completed[i] ? '✓ ' : (i + 1) + '. ') + (st.stepLabel || 'Etap ' + (i + 1));
        btn.addEventListener('click', () => loadStage(i));
        hud.appendChild(btn);
      });
    }

    function loadStage(idx) {
      currentIdx = idx;
      const st = STAGES[idx];
      if (!st) return;

      renderHud();
      document.getElementById('svgSahneAlani').innerHTML = st.svgScene || '<div style="padding:20px;color:#64748b;">Görsel sahne</div>';
      document.getElementById('sahneNotu').textContent = st.sceneCaption || st.title;
      document.getElementById('etapBaslik').textContent = (idx + 1) + '. ' + st.title;
      document.getElementById('etapYonerge').textContent = st.instruction || '';

      document.getElementById('btn-onceki').disabled = idx === 0;
      document.getElementById('btn-sonraki').textContent =
        idx === STAGES.length - 1 ? '🏆 Özeti Gör' : 'Sonraki →';

      setFeedback('Görevi tamamlamak için yukarıdaki seçenekleri kullanın.', 'bilgi');
      renderInteraction(st, idx);
    }

    function renderInteraction(st, idx) {
      const area = document.getElementById('etkilesimAlani');
      area.innerHTML = '';
      const d = st.data || {};

      if (st.interactionType === 'explore') {
        const cards = d.cards || [];
        if (!stageState[idx]) stageState[idx] = { seen: {} };
        const seen = stageState[idx].seen;

        cards.forEach((c) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'secenek-btn' + (seen[c.id] ? ' dogru' : '');
          btn.innerHTML = '<span>' + c.label + '</span><span>' + (seen[c.id] ? '✓ İncelendi' : 'İncele →') + '</span>';
          btn.addEventListener('click', () => {
            seen[c.id] = true;
            playTone('ok');
            setFeedback('<strong>' + c.label + ':</strong> ' + c.detail, 'dogru');
            if (Object.keys(seen).length >= cards.length) {
              markStageDone(idx, 20);
            }
            renderInteraction(st, idx);
          });
          area.appendChild(btn);
        });
        return;
      }

      if (st.interactionType === 'classify') {
        const categories = d.categories || [];
        const items = d.items || [];
        if (!stageState[idx]) stageState[idx] = { placed: {}, selectedId: null };
        const state = stageState[idx];

        const remaining = items.filter((it) => !state.placed[it.id]);
        if (remaining.length === 0) {
          markStageDone(idx, 25);
          const doneBox = document.createElement('div');
          doneBox.className = 'secenek-btn dogru';
          doneBox.textContent = '✓ Tüm öğeler doğru kategorilere yerleştirildi!';
          area.appendChild(doneBox);
          return;
        }

        const listTitle = document.createElement('div');
        listTitle.style.cssText = 'font-size:13px;font-weight:800;color:#5d6084;';
        listTitle.textContent = '1. Öğeyi seçin (' + remaining.length + ' kaldı):';
        area.appendChild(listTitle);

        remaining.forEach((it) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'secenek-btn' + (state.selectedId === it.id ? ' secili' : '');
          btn.textContent = it.text;
          btn.addEventListener('click', () => {
            state.selectedId = it.id;
            setFeedback('"' + it.text + '" seçildi. Şimdi aşağıdan ait olduğu grubu seçin.', 'bilgi');
            renderInteraction(st, idx);
          });
          area.appendChild(btn);
        });

        const catTitle = document.createElement('div');
        catTitle.style.cssText = 'font-size:13px;font-weight:800;color:#5d6084;margin-top:6px;';
        catTitle.textContent = '2. Gruba yerleştirin:';
        area.appendChild(catTitle);

        const grid = document.createElement('div');
        grid.className = 'kat-grid';
        categories.forEach((cat) => {
          const cb = document.createElement('button');
          cb.type = 'button';
          cb.className = 'kat-btn';
          cb.textContent = cat.name;
          cb.addEventListener('click', () => {
            if (!state.selectedId) {
              setFeedback('Önce yukarıdan bir öğe seçmelisiniz.', 'yanlis');
              return;
            }
            const item = items.find((x) => x.id === state.selectedId);
            if (!item) return;
            if (item.categoryId === cat.id) {
              state.placed[item.id] = cat.id;
              state.selectedId = null;
              playTone('ok');
              setFeedback('Doğru! "' + item.text + '" → ' + cat.name + '. ' + (item.reason || ''), 'dogru');
              if (Object.keys(state.placed).length >= items.length) {
                markStageDone(idx, 25);
              }
              renderInteraction(st, idx);
            } else {
              playTone('err');
              setFeedback('"' + item.text + '" bu gruba ait değil. İpucu alıp tekrar deneyebilirsiniz.', 'yanlis');
            }
          });
          grid.appendChild(cb);
        });
        area.appendChild(grid);
        return;
      }

      if (st.interactionType === 'order') {
        const correctSteps = d.steps || [];
        if (!stageState[idx]) {
          const shuffled = [...correctSteps].sort(() => Math.random() - 0.5);
          stageState[idx] = { current: shuffled, solved: false };
        }
        const state = stageState[idx];

        state.current.forEach((step, pos) => {
          const row = document.createElement('div');
          row.className = 'secenek-btn' + (state.solved ? ' dogru' : '');
          row.style.cursor = 'default';
          row.innerHTML = '<span><strong>' + (pos + 1) + '.</strong> ' + step.text + '</span>';

          if (!state.solved) {
            const ctrls = document.createElement('span');
            ctrls.style.cssText = 'display:inline-flex;gap:4px;flex-shrink:0;';
            const up = document.createElement('button');
            up.type = 'button';
            up.className = 'mini-btn';
            up.textContent = '▲';
            up.disabled = pos === 0;
            up.addEventListener('click', () => {
              [state.current[pos - 1], state.current[pos]] = [state.current[pos], state.current[pos - 1]];
              renderInteraction(st, idx);
            });
            const dn = document.createElement('button');
            dn.type = 'button';
            dn.className = 'mini-btn';
            dn.textContent = '▼';
            dn.disabled = pos === state.current.length - 1;
            dn.addEventListener('click', () => {
              [state.current[pos + 1], state.current[pos]] = [state.current[pos], state.current[pos + 1]];
              renderInteraction(st, idx);
            });
            ctrls.appendChild(up);
            ctrls.appendChild(dn);
            row.appendChild(ctrls);
          }
          area.appendChild(row);
        });

        if (!state.solved) {
          const checkBtn = document.createElement('button');
          checkBtn.type = 'button';
          checkBtn.className = 'btn-3d nav-sonraki';
          checkBtn.style.marginTop = '6px';
          checkBtn.textContent = '✓ Sıralamayı Kontrol Et';
          checkBtn.addEventListener('click', () => {
            const ok = state.current.every((s, i) => s.id === correctSteps[i].id);
            if (ok) {
              state.solved = true;
              playTone('ok');
              markStageDone(idx, 25);
              setFeedback('Harika! Doğru sıralamayı kurdun. ' + (d.explanation || ''), 'dogru');
              renderInteraction(st, idx);
            } else {
              playTone('err');
              setFeedback('Bazı adımların sırası henüz doğru değil. Ok butonlarıyla yer değiştirip tekrar dene.', 'yanlis');
            }
          });
          area.appendChild(checkBtn);
        }
        return;
      }

      // Default: quiz
      const options = d.options || [];
      if (!stageState[idx]) stageState[idx] = { chosen: null };
      const state = stageState[idx];

      if (d.question) {
        const qEl = document.createElement('div');
        qEl.style.cssText = 'font-weight:800;font-size:15px;margin-bottom:4px;';
        qEl.textContent = d.question;
        area.appendChild(qEl);
      }

      const letters = ['A', 'B', 'C', 'D'];
      options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        let cls = 'secenek-btn';
        if (state.chosen !== null) {
          if (i === d.correctIndex) cls += ' dogru';
          else if (i === state.chosen) cls += ' yanlis';
        }
        btn.className = cls;
        btn.disabled = state.chosen !== null;
        btn.innerHTML = '<span><strong>' + (letters[i] || i + 1) + ')</strong> ' + opt + '</span>';
        btn.addEventListener('click', () => {
          state.chosen = i;
          if (i === d.correctIndex) {
            playTone('ok');
            markStageDone(idx, 25);
            setFeedback('Doğru! ' + (d.explanation || ''), 'dogru');
          } else {
            playTone('err');
            setFeedback('Doğru cevap: ' + (options[d.correctIndex] || '') + '. ' + (d.explanation || ''), 'yanlis');
            markStageDone(idx, 0);
          }
          renderInteraction(st, idx);
        });
        area.appendChild(btn);
      });
    }

    function showSummary() {
      document.getElementById('ekran-oyun').classList.add('hidden');
      document.getElementById('ekran-sonuc').classList.remove('hidden');
      const maxScore = STAGES.length * 25;
      document.getElementById('sonucMetni').textContent =
        'Toplam ' + score + ' puan kazandın (' + Object.keys(completed).length + ' / ' + STAGES.length + ' etap tamamlandı).';

      const list = document.getElementById('ozetListe');
      list.innerHTML = '';
      STAGES.forEach((st, i) => {
        const row = document.createElement('div');
        row.className = 'ozet-satir';
        row.textContent = (completed[i] ? '✅ ' : '⏳ ') + (i + 1) + '. ' + st.title;
        list.appendChild(row);
      });
      SCORM.complete(score, maxScore);
    }

    function resetAll() {
      currentIdx = 0;
      score = 0;
      Object.keys(completed).forEach((k) => delete completed[k]);
      Object.keys(stageState).forEach((k) => delete stageState[k]);
      document.getElementById('puanPili').textContent = '⭐ 0 Puan';
      document.getElementById('ekran-sonuc').classList.add('hidden');
      document.getElementById('ekran-oyun').classList.remove('hidden');
      loadStage(0);
    }

    document.getElementById('btn-basla').addEventListener('click', () => {
      document.getElementById('ekran-kapak').classList.add('hidden');
      document.getElementById('ekran-oyun').classList.remove('hidden');
      loadStage(0);
    });
    document.getElementById('btn-onceki').addEventListener('click', () => {
      if (currentIdx > 0) loadStage(currentIdx - 1);
    });
    document.getElementById('btn-sonraki').addEventListener('click', () => {
      if (currentIdx + 1 < STAGES.length) loadStage(currentIdx + 1);
      else showSummary();
    });
    document.getElementById('btn-ipucu').addEventListener('click', () => {
      const st = STAGES[currentIdx];
      setFeedback('<strong>İpucu:</strong> ' + (st?.hint || 'Yönergeyi dikkatlice okuyup görsel sahneyi inceleyin.'), 'bilgi');
    });
    document.getElementById('btn-tts').addEventListener('click', () => {
      const st = STAGES[currentIdx];
      speak((st?.title || '') + '. ' + (st?.instruction || ''));
    });
    document.getElementById('btn-ses').addEventListener('click', (e) => {
      soundEnabled = !soundEnabled;
      e.currentTarget.textContent = soundEnabled ? '🔔' : '🔇';
    });
    document.getElementById('btn-bastan').addEventListener('click', resetAll);
    document.getElementById('btn-tekrar').addEventListener('click', resetAll);

    renderCoverStages();
  </script>
</body>
</html>`;
}
