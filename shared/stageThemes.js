export const STAGE_THEMES = [
  {
    id: 'eba_classic',
    name: 'Akıllı Tahta Klasik (İndigo & Altın)',
    layoutLabel: '7/5 Sol Sahne · Sağ Kontrol',
    layoutType: 'left_stage',
    description:
      'Üstte etiketli adım HUD çubuğu, solda geniş 7/12 görsel sahne, sağda görev paneli ve altında kalıcı dönüt kutusu. Tüm dersler için dengeli EBA standardı.',
    palette: ['#f0f1f9', '#3b5bdb', '#dfa800', '#269c65'],
    vars: {
      arkaplan: '#f0f1f9',
      yuzey: '#ffffff',
      metin: '#1b1c3a',
      ikincil: '#5d6084',
      cizgi: '#daddec',
      tema: '#3b5bdb',
      vurgu: '#dfa800',
      vurguKoyu: '#b28600',
      dogru: '#269c65',
      dogruAcik: '#e2f6ec',
      yanlis: '#dc2626',
      yanlisAcik: '#fee2e2',
      bilgiAcik: '#eef2ff',
      hudBg: 'rgba(255,255,255,0.9)',
      sahneBg: '#f8f9fe',
      kapakBg:
        'radial-gradient(circle at 18% 24%, rgba(59,91,219,0.16), transparent 46%), radial-gradient(circle at 84% 76%, rgba(223,168,0,0.2), transparent 45%), linear-gradient(135deg, #eef2ff 0%, #f5f6fc 50%, #e7ecff 100%)',
      isDark: false
    },
    promptGuide:
      'Görsel Tema: Akıllı Tahta Klasik (İndigo #3b5bdb, Altın #dfa800, Lavanta zemin #f0f1f9). Yerleşim: Sol 7/12 geniş görsel sahne, sağ 5/12 kontrol ve kalıcı dönüt sütunu.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eef2ff"/><stop offset="100%" stop-color="#e0e7ff"/></linearGradient>
    <linearGradient id="g1s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b5bdb"/><stop offset="100%" stop-color="#1e40af"/></linearGradient>
  </defs>
  <rect width="640" height="360" rx="14" fill="url(#g1)"/>
  <!-- Üst HUD -->
  <rect x="0" y="0" width="640" height="40" fill="#ffffff" fill-opacity="0.92"/>
  <line x1="0" y1="40" x2="640" y2="40" stroke="#daddec" stroke-width="1.5"/>
  <rect x="14" y="10" width="68" height="20" rx="10" fill="#269c65"/>
  <text x="48" y="24" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui">✓ 1. Keşfet</text>
  <rect x="88" y="10" width="72" height="20" rx="10" fill="#dfa800"/>
  <text x="124" y="24" text-anchor="middle" fill="#1b1c3a" font-size="9" font-weight="800" font-family="system-ui">2. Sınıfla</text>
  <rect x="166" y="10" width="66" height="20" rx="10" fill="#fff" stroke="#daddec"/>
  <text x="199" y="24" text-anchor="middle" fill="#5d6084" font-size="9" font-weight="700" font-family="system-ui">3. Uygula</text>
  <rect x="238" y="10" width="62" height="20" rx="10" fill="#fff" stroke="#daddec"/>
  <text x="269" y="24" text-anchor="middle" fill="#5d6084" font-size="9" font-weight="700" font-family="system-ui">4. Test</text>
  <rect x="546" y="10" width="80" height="20" rx="10" fill="#fef9c3" stroke="#facc15"/>
  <text x="586" y="24" text-anchor="middle" fill="#854d0e" font-size="9.5" font-weight="800" font-family="system-ui">⭐ 40 Puan</text>
  <!-- Sol 7/12 Görsel Sahne -->
  <rect x="16" y="52" width="366" height="258" rx="14" fill="#ffffff" stroke="#daddec" stroke-width="1.5"/>
  <rect x="26" y="62" width="346" height="206" rx="10" fill="#f8f9fe" stroke="#e2e8f0"/>
  <!-- İllüstrasyon: Güneş/Dünya/Sahne Diyagramı -->
  <circle cx="199" cy="162" r="64" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2" stroke-dasharray="6 4"/>
  <circle cx="199" cy="162" r="32" fill="url(#g1s)"/>
  <circle cx="255" cy="132" r="14" fill="#dfa800"/>
  <circle cx="142" cy="186" r="11" fill="#269c65"/>
  <rect x="148" y="236" width="102" height="18" rx="9" fill="#3b5bdb" fill-opacity="0.12"/>
  <text x="199" y="248" text-anchor="middle" fill="#3b5bdb" font-size="9" font-weight="700" font-family="system-ui">7/12 Etkileşimli Sahne</text>
  <rect x="26" y="276" width="346" height="24" rx="8" fill="#eef2ff"/>
  <text x="38" y="292" fill="#1b1c3a" font-size="9.5" font-weight="600" font-family="system-ui">Sahne Notu: Kavram ilişkilerini görsel sahnede incele.</text>
  <!-- Sağ 5/12 Kontrol + Kalıcı Dönüt -->
  <rect x="394" y="52" width="230" height="190" rx="14" fill="#ffffff" stroke="#daddec" stroke-width="1.5"/>
  <text x="408" y="74" fill="#1b1c3a" font-size="11.5" font-weight="800" font-family="system-ui">2. Kavramları Sınıflandır</text>
  <rect x="408" y="84" width="202" height="28" rx="8" fill="#dbeafe" stroke="#3b5bdb" stroke-width="1.5"/>
  <text x="418" y="102" fill="#1e3a8a" font-size="9.5" font-weight="700" font-family="system-ui">A) Seçili etkileşim kartı</text>
  <rect x="408" y="120" width="202" height="28" rx="8" fill="#ffffff" stroke="#daddec"/>
  <text x="418" y="138" fill="#1b1c3a" font-size="9.5" font-weight="600" font-family="system-ui">B) İkinci seçenek kartı</text>
  <rect x="408" y="156" width="96" height="26" rx="8" fill="#f5f7ff" stroke="#3b5bdb" stroke-dasharray="4 3"/>
  <text x="456" y="172" text-anchor="middle" fill="#3b5bdb" font-size="9" font-weight="700" font-family="system-ui">Grup 1</text>
  <rect x="514" y="156" width="96" height="26" rx="8" fill="#f5f7ff" stroke="#3b5bdb" stroke-dasharray="4 3"/>
  <text x="562" y="172" text-anchor="middle" fill="#3b5bdb" font-size="9" font-weight="700" font-family="system-ui">Grup 2</text>
  <!-- Kalıcı Dönüt Bandı -->
  <rect x="394" y="250" width="230" height="60" rx="12" fill="#e2f6ec" stroke="#269c65" stroke-width="1.5"/>
  <text x="408" y="274" fill="#14532d" font-size="10" font-weight="800" font-family="system-ui">✅ Harika! Doğru sınıflandırma.</text>
  <text x="408" y="292" fill="#166534" font-size="8.5" font-family="system-ui">Kalıcı dönüt kartı her adımda rehberlik eder.</text>
  <!-- Alt Gezinti -->
  <rect x="16" y="320" width="76" height="28" rx="9" fill="#ffffff" stroke="#daddec"/>
  <text x="54" y="338" text-anchor="middle" fill="#5d6084" font-size="9.5" font-weight="700" font-family="system-ui">← Önceki</text>
  <rect x="532" y="320" width="92" height="28" rx="9" fill="#dfa800"/>
  <text x="578" y="338" text-anchor="middle" fill="#1b1c3a" font-size="9.5" font-weight="800" font-family="system-ui">Sonraki →</text>
</svg>`
  },
  {
    id: 'cyber_lab',
    name: 'Teknoloji & Siber Atölye (Gece & Neon)',
    layoutLabel: 'Üst Sinematik Sahne · Alt 2 Sütun Konsol',
    layoutType: 'top_stage',
    description:
      'Koyu uzay laciverti zemin üzerinde neon camgöbeği ve zümrüt vurgular. Üstte tam genişlik sinematik sahne, altta yan yana görev konsolu ve canlı dönüt ekranı.',
    palette: ['#0b1120', '#06b6d4', '#10b981', '#8b5cf6'],
    vars: {
      arkaplan: '#0b1120',
      yuzey: '#131c31',
      metin: '#f1f5f9',
      ikincil: '#94a3b8',
      cizgi: '#263450',
      tema: '#06b6d4',
      vurgu: '#10b981',
      vurguKoyu: '#047857',
      dogru: '#10b981',
      dogruAcik: '#064e3b',
      yanlis: '#f87171',
      yanlisAcik: '#450a0a',
      bilgiAcik: '#172554',
      hudBg: 'rgba(19,28,49,0.95)',
      sahneBg: '#0f172a',
      kapakBg:
        'radial-gradient(circle at 20% 25%, rgba(6,182,212,0.22), transparent 45%), radial-gradient(circle at 80% 75%, rgba(139,92,246,0.22), transparent 45%), linear-gradient(135deg, #0b1120 0%, #111b33 100%)',
      isDark: true
    },
    promptGuide:
      'Görsel Tema: Koyu Teknoloji & Siber Atölye (Koyu lacivert #0b1120, neon camgöbeği #06b6d4, zümrüt #10b981, mor #8b5cf6). Yerleşim: Üstte tam genişlik sinematik sahne, altta 2 sütunlu kontrol ve dönüt konsolu.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b1120"/><stop offset="100%" stop-color="#172038"/></linearGradient>
    <linearGradient id="g2n" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#06b6d4"/><stop offset="100%" stop-color="#8b5cf6"/></linearGradient>
  </defs>
  <rect width="640" height="360" rx="14" fill="url(#g2)"/>
  <!-- Üst HUD -->
  <rect x="0" y="0" width="640" height="38" fill="#131c31"/>
  <line x1="0" y1="38" x2="640" y2="38" stroke="#263450"/>
  <circle cx="24" cy="19" r="6" fill="#10b981"/>
  <rect x="40" y="10" width="76" height="18" rx="9" fill="#06b6d4"/>
  <text x="78" y="22" text-anchor="middle" fill="#0b1120" font-size="8.5" font-weight="800" font-family="system-ui">1. Sistem Kur</text>
  <rect x="122" y="10" width="72" height="18" rx="9" fill="#1e293b" stroke="#334155"/>
  <text x="158" y="22" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="700" font-family="system-ui">2. Bağla</text>
  <rect x="200" y="10" width="72" height="18" rx="9" fill="#1e293b" stroke="#334155"/>
  <text x="236" y="22" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="700" font-family="system-ui">3. Test Et</text>
  <rect x="544" y="10" width="80" height="18" rx="9" fill="#064e3b" stroke="#10b981"/>
  <text x="584" y="22" text-anchor="middle" fill="#6ee7b7" font-size="9" font-weight="800" font-family="system-ui">⚡ 80 XP</text>
  <!-- Üst Tam Genişlik Sinematik Sahne -->
  <rect x="16" y="48" width="608" height="154" rx="14" fill="#0f172a" stroke="#06b6d4" stroke-width="1.5"/>
  <!-- Devre / Ağ Görseli -->
  <path d="M90 124 L210 124 L240 94 L390 94 L420 124 L550 124" fill="none" stroke="url(#g2n)" stroke-width="3"/>
  <rect x="56" y="96" width="68" height="54" rx="10" fill="#131c31" stroke="#06b6d4" stroke-width="2"/>
  <text x="90" y="126" text-anchor="middle" fill="#67e8f9" font-size="10" font-weight="800" font-family="monospace">GİRİŞ</text>
  <rect x="264" y="72" width="112" height="62" rx="12" fill="#131c31" stroke="#8b5cf6" stroke-width="2"/>
  <text x="320" y="106" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="800" font-family="monospace">CPU / İŞLEM</text>
  <rect x="516" y="96" width="68" height="54" rx="10" fill="#131c31" stroke="#10b981" stroke-width="2"/>
  <text x="550" y="126" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="800" font-family="monospace">ÇIKIŞ</text>
  <text x="320" y="186" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui">Üst Geniş Sinematik Sahne (Tam Genişlik 16:9)</text>
  <!-- Alt 2 Sütun Konsol -->
  <rect x="16" y="212" width="360" height="98" rx="12" fill="#131c31" stroke="#263450" stroke-width="1.5"/>
  <text x="30" y="232" fill="#f1f5f9" font-size="10.5" font-weight="800" font-family="system-ui">Görev Konsolu: Doğru Modülü Seç</text>
  <rect x="30" y="242" width="160" height="24" rx="7" fill="#1e293b" stroke="#06b6d4"/>
  <text x="40" y="258" fill="#e2e8f0" font-size="9" font-weight="700" font-family="system-ui">A) Donanım Birimi</text>
  <rect x="200" y="242" width="160" height="24" rx="7" fill="#1e293b" stroke="#334155"/>
  <text x="210" y="258" fill="#cbd5e1" font-size="9" font-weight="700" font-family="system-ui">B) Sistem Yazılımı</text>
  <rect x="30" y="274" width="160" height="24" rx="7" fill="#1e293b" stroke="#334155"/>
  <text x="40" y="290" fill="#cbd5e1" font-size="9" font-weight="700" font-family="system-ui">C) Depolama</text>
  <!-- Sağ Alt Canlı Dönüt -->
  <rect x="388" y="212" width="236" height="98" rx="12" fill="#064e3b" stroke="#10b981" stroke-width="1.5"/>
  <text x="402" y="236" fill="#6ee7b7" font-size="10.5" font-weight="800" font-family="system-ui">✅ Sistem Durumu: AKTİF</text>
  <text x="402" y="256" fill="#d1fae5" font-size="9" font-family="system-ui">Sinyal akışı doğrulandı.</text>
  <text x="402" y="274" fill="#a7f3d0" font-size="8.5" font-family="system-ui">Alt konsol düzeni geniş görseller için ideal.</text>
  <!-- Alt Gezinti -->
  <rect x="16" y="320" width="76" height="28" rx="9" fill="#131c31" stroke="#263450"/>
  <text x="54" y="338" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="700" font-family="system-ui">← Önceki</text>
  <rect x="532" y="320" width="92" height="28" rx="9" fill="#10b981"/>
  <text x="578" y="338" text-anchor="middle" fill="#0b1120" font-size="9.5" font-weight="800" font-family="system-ui">Sonraki →</text>
</svg>`
  },
  {
    id: 'science_nature',
    name: 'Bilim & Doğa Laboratuvarı (Zümrüt & Okyanus)',
    layoutLabel: 'Sol 5/12 Deney Paneli · Sağ 7/12 Sahne',
    layoutType: 'right_stage',
    description:
      'Ferah nane-zümrüt bilim teması. Ters sütun yerleşimi: Solda deney/görev kontrol paneli ve gözlem kutusu, sağda büyük 7/12 laboratuvar sahnesi.',
    palette: ['#ecfdf5', '#059669', '#0284c7', '#f59e0b'],
    vars: {
      arkaplan: '#ecfdf5',
      yuzey: '#ffffff',
      metin: '#064e3b',
      ikincil: '#3f6e5c',
      cizgi: '#bbf7d0',
      tema: '#059669',
      vurgu: '#0284c7',
      vurguKoyu: '#0369a1',
      dogru: '#059669',
      dogruAcik: '#d1fae5',
      yanlis: '#dc2626',
      yanlisAcik: '#fee2e2',
      bilgiAcik: '#e0f2fe',
      hudBg: 'rgba(255,255,255,0.92)',
      sahneBg: '#f0fdf4',
      kapakBg:
        'radial-gradient(circle at 20% 20%, rgba(5,150,105,0.16), transparent 46%), radial-gradient(circle at 80% 80%, rgba(2,132,199,0.16), transparent 46%), linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 100%)',
      isDark: false
    },
    promptGuide:
      'Görsel Tema: Bilim & Doğa Laboratuvarı (Nane zemin #ecfdf5, bilim yeşili #059669, okyanus mavisi #0284c7). Yerleşim: Sol 5/12 deney kontrolü + kalıcı gözlem kutusu, sağ 7/12 büyük laboratuvar sahnesi.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="360" rx="14" fill="#ecfdf5"/>
  <!-- Üst HUD -->
  <rect x="0" y="0" width="640" height="40" fill="#ffffff"/>
  <line x1="0" y1="40" x2="640" y2="40" stroke="#bbf7d0" stroke-width="1.5"/>
  <rect x="16" y="10" width="76" height="20" rx="10" fill="#059669"/>
  <text x="54" y="24" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui">1. Hipotez</text>
  <rect x="98" y="10" width="72" height="20" rx="10" fill="#0284c7"/>
  <text x="134" y="24" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui">2. Deney</text>
  <rect x="176" y="10" width="74" height="20" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
  <text x="213" y="24" text-anchor="middle" fill="#3f6e5c" font-size="9" font-weight="700" font-family="system-ui">3. Çıkarım</text>
  <rect x="548" y="10" width="76" height="20" rx="10" fill="#d1fae5" stroke="#059669"/>
  <text x="586" y="24" text-anchor="middle" fill="#065f46" font-size="9" font-weight="800" font-family="system-ui">🔬 60 Puan</text>
  <!-- SOL 5/12 Deney Kontrolü -->
  <rect x="16" y="52" width="230" height="190" rx="14" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="30" y="74" fill="#064e3b" font-size="11" font-weight="800" font-family="system-ui">Deney Kontrol Paneli</text>
  <rect x="30" y="88" width="202" height="28" rx="8" fill="#d1fae5" stroke="#059669"/>
  <text x="40" y="106" fill="#065f46" font-size="9.5" font-weight="700" font-family="system-ui">✓ Gözlem 1: Isı Artışı</text>
  <rect x="30" y="124" width="202" height="28" rx="8" fill="#ffffff" stroke="#bbf7d0"/>
  <text x="40" y="142" fill="#064e3b" font-size="9.5" font-weight="600" font-family="system-ui">Gözlem 2: Hal Değişimi</text>
  <rect x="30" y="160" width="202" height="28" rx="8" fill="#ffffff" stroke="#bbf7d0"/>
  <text x="40" y="178" fill="#064e3b" font-size="9.5" font-weight="600" font-family="system-ui">Gözlem 3: Yoğuşma</text>
  <!-- Sol Alt Gözlem Bandı -->
  <rect x="16" y="250" width="230" height="60" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="30" y="274" fill="#0c4a6e" font-size="10" font-weight="800" font-family="system-ui">💡 Bilimsel Gözlem Notu</text>
  <text x="30" y="292" fill="#075985" font-size="8.5" font-family="system-ui">Sol kontrol + sağ büyük deney sahnesi.</text>
  <!-- SAĞ 7/12 Büyük Laboratuvar Sahnesi -->
  <rect x="258" y="52" width="366" height="258" rx="14" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.5"/>
  <rect x="268" y="62" width="346" height="206" rx="10" fill="#f0fdf4" stroke="#dcfce7"/>
  <!-- Beher & Deney Tüpü İllüstrasyonu -->
  <path d="M380 110 L380 210 Q380 226 396 226 L464 226 Q480 226 480 210 L480 110" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
  <rect x="384" y="164" width="92" height="58" rx="8" fill="#38bdf8" fill-opacity="0.65"/>
  <circle cx="412" cy="186" r="6" fill="#ffffff" fill-opacity="0.8"/>
  <circle cx="445" cy="198" r="8" fill="#ffffff" fill-opacity="0.8"/>
  <circle cx="430" cy="146" r="5" fill="#059669"/>
  <rect x="506" y="116" width="22" height="106" rx="11" fill="#fff" stroke="#059669" stroke-width="2.5"/>
  <rect x="511" y="158" width="12" height="58" rx="6" fill="#f59e0b"/>
  <rect x="268" y="276" width="346" height="24" rx="8" fill="#d1fae5"/>
  <text x="280" y="292" fill="#065f46" font-size="9.5" font-weight="700" font-family="system-ui">Sağ 7/12 Geniş Laboratuvar &amp; Deney Sahnesi</text>
  <!-- Alt Gezinti -->
  <rect x="16" y="320" width="76" height="28" rx="9" fill="#ffffff" stroke="#bbf7d0"/>
  <text x="54" y="338" text-anchor="middle" fill="#3f6e5c" font-size="9.5" font-weight="700" font-family="system-ui">← Önceki</text>
  <rect x="532" y="320" width="92" height="28" rx="9" fill="#0284c7"/>
  <text x="578" y="338" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800" font-family="system-ui">Sonraki →</text>
</svg>`
  },
  {
    id: 'warm_story',
    name: 'Hikâye & Keşif Defteri (Sıcak Krem & Mercan)',
    layoutLabel: 'Merkez Sinematik Kart · Kitap Düzeni',
    layoutType: 'story_center',
    description:
      'Sıcak parşömen/krem zemin, mercan ve adaçayı vurguları. Hikâye, Türkçe, Sosyal, Tarih ve Özel Eğitim için odaklanmış kitap/defter yerleşimi.',
    palette: ['#fdf6ec', '#ea580c', '#15803d', '#9a3412'],
    vars: {
      arkaplan: '#fdf6ec',
      yuzey: '#fffdf9',
      metin: '#3b1d0a',
      ikincil: '#7c5338',
      cizgi: '#fed7aa',
      tema: '#ea580c',
      vurgu: '#f59e0b',
      vurguKoyu: '#b45309',
      dogru: '#15803d',
      dogruAcik: '#dcfce7',
      yanlis: '#b91c1c',
      yanlisAcik: '#fee2e2',
      bilgiAcik: '#ffedd5',
      hudBg: 'rgba(255,253,249,0.94)',
      sahneBg: '#fff7ed',
      kapakBg:
        'radial-gradient(circle at 20% 25%, rgba(234,88,12,0.14), transparent 45%), radial-gradient(circle at 80% 75%, rgba(21,128,61,0.12), transparent 45%), linear-gradient(135deg, #fdf6ec 0%, #ffedd5 100%)',
      isDark: false
    },
    promptGuide:
      'Görsel Tema: Sıcak Hikâye & Keşif Defteri (Krem #fdf6ec, Mercan #ea580c, Adaçayı #15803d). Yerleşim: Ortalanmış sıcak hikâye sahnesi + altında etkileşim kartı ve dönüt şeridi.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="360" rx="14" fill="#fdf6ec"/>
  <!-- Üst HUD -->
  <rect x="0" y="0" width="640" height="40" fill="#fffdf9"/>
  <line x1="0" y1="40" x2="640" y2="40" stroke="#fed7aa" stroke-width="1.5"/>
  <rect x="190" y="10" width="60" height="20" rx="10" fill="#15803d"/>
  <text x="220" y="24" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui">✓ Bölüm 1</text>
  <rect x="258" y="10" width="64" height="20" rx="10" fill="#ea580c"/>
  <text x="290" y="24" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="system-ui">Bölüm 2</text>
  <rect x="330" y="10" width="60" height="20" rx="10" fill="#fff7ed" stroke="#fed7aa"/>
  <text x="360" y="24" text-anchor="middle" fill="#7c5338" font-size="9" font-weight="700" font-family="system-ui">Bölüm 3</text>
  <!-- Merkez Kitap Kartı -->
  <rect x="44" y="50" width="552" height="260" rx="18" fill="#fffdf9" stroke="#fed7aa" stroke-width="2"/>
  <!-- Üst İllüstrasyon Şeridi -->
  <rect x="58" y="62" width="524" height="114" rx="12" fill="#fff7ed" stroke="#fed7aa"/>
  <circle cx="148" cy="118" r="34" fill="#fed7aa"/>
  <path d="M122 132 Q148 96 174 132" fill="#ea580c"/>
  <path d="M210 144 Q280 86 350 144 Q410 98 490 144 Z" fill="#15803d" fill-opacity="0.28"/>
  <circle cx="486" cy="92" r="18" fill="#f59e0b"/>
  <text x="320" y="164" text-anchor="middle" fill="#7c5338" font-size="9.5" font-weight="700" font-family="system-ui">Merkez Sinematik Hikâye / Defter Sahnesi</text>
  <!-- Alt Etkileşim & Dönüt -->
  <rect x="58" y="186" width="256" height="54" rx="10" fill="#ffffff" stroke="#ea580c" stroke-width="1.5"/>
  <text x="70" y="210" fill="#3b1d0a" font-size="10" font-weight="800" font-family="system-ui">1. Karar / Etkileşim Seçeneği</text>
  <text x="70" y="226" fill="#7c5338" font-size="8.5" font-family="system-ui">Sıcak ve okunaklı kart düzeni</text>
  <rect x="326" y="186" width="256" height="54" rx="10" fill="#ffffff" stroke="#fed7aa"/>
  <text x="338" y="210" fill="#3b1d0a" font-size="10" font-weight="700" font-family="system-ui">2. Alternatif Seçenek</text>
  <text x="338" y="226" fill="#7c5338" font-size="8.5" font-family="system-ui">Hikâye akışını yönlendir</text>
  <rect x="58" y="250" width="524" height="46" rx="10" fill="#dcfce7" stroke="#15803d"/>
  <text x="72" y="278" fill="#14532d" font-size="10" font-weight="700" font-family="system-ui">✅ Harika seçim! Empati kurarak doğru sonuca ulaştın.</text>
  <!-- Alt Gezinti -->
  <rect x="44" y="320" width="76" height="28" rx="9" fill="#fffdf9" stroke="#fed7aa"/>
  <text x="82" y="338" text-anchor="middle" fill="#7c5338" font-size="9.5" font-weight="700" font-family="system-ui">← Önceki</text>
  <rect x="504" y="320" width="92" height="28" rx="9" fill="#f59e0b"/>
  <text x="550" y="338" text-anchor="middle" fill="#3b1d0a" font-size="9.5" font-weight="800" font-family="system-ui">Sonraki →</text>
</svg>`
  },
  {
    id: 'math_studio',
    name: 'Matematik & Analitik Stüdyo (Kareli Tahta & Mor)',
    layoutLabel: 'Sol Dikey Menü · 6/6 Dengeli Tahta',
    layoutType: 'sidebar_split',
    description:
      'İnce kareli defter arka planı, kobalt mavisi ve mor vurgular. Sol kenarda dikey etap menüsü, sağda eşit 6/6 bölünmüş görsel model tahtası ve çözüm alanı.',
    palette: ['#f8fafc', '#2563eb', '#7c3aed', '#f97316'],
    vars: {
      arkaplan: '#f8fafc',
      yuzey: '#ffffff',
      metin: '#0f172a',
      ikincil: '#475569',
      cizgi: '#cbd5e1',
      tema: '#7c3aed',
      vurgu: '#2563eb',
      vurguKoyu: '#1d4ed8',
      dogru: '#16a34a',
      dogruAcik: '#dcfce7',
      yanlis: '#dc2626',
      yanlisAcik: '#fee2e2',
      bilgiAcik: '#f3e8ff',
      hudBg: 'rgba(255,255,255,0.95)',
      sahneBg: '#ffffff',
      kapakBg:
        'radial-gradient(circle at 20% 25%, rgba(124,58,237,0.14), transparent 45%), radial-gradient(circle at 80% 75%, rgba(37,99,235,0.14), transparent 45%), linear-gradient(135deg, #f8fafc 0%, #ede9fe 100%)',
      isDark: false
    },
    promptGuide:
      'Görsel Tema: Matematik & Analitik Stüdyo (Kareli tahta #f8fafc, Kobalt #2563eb, Mor #7c3aed, Turuncu #f97316). Yerleşim: Sol dikey adım menüsü + ortada eşit 6/6 görsel model ve çözüm sütunu.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid5" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="640" height="360" rx="14" fill="#f8fafc"/>
  <rect width="640" height="360" rx="14" fill="url(#grid5)"/>
  <!-- Sol Dikey Adım Menüsü -->
  <rect x="0" y="0" width="118" height="360" fill="#ffffff"/>
  <line x1="118" y1="0" x2="118" y2="360" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="14" y="28" fill="#7c3aed" font-size="10.5" font-weight="900" font-family="system-ui">📐 ETAPLAR</text>
  <rect x="12" y="42" width="94" height="26" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="20" y="59" fill="#14532d" font-size="9" font-weight="700" font-family="system-ui">✓ 1. Model</text>
  <rect x="12" y="76" width="94" height="26" rx="8" fill="#7c3aed"/>
  <text x="20" y="93" fill="#ffffff" font-size="9" font-weight="800" font-family="system-ui">2. Denklem</text>
  <rect x="12" y="110" width="94" height="26" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="20" y="127" fill="#475569" font-size="9" font-weight="700" font-family="system-ui">3. Grafik</text>
  <rect x="12" y="144" width="94" height="26" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="20" y="161" fill="#475569" font-size="9" font-weight="700" font-family="system-ui">4. Ölçme</text>
  <rect x="12" y="316" width="94" height="26" rx="8" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="59" y="333" text-anchor="middle" fill="#6b21a8" font-size="9.5" font-weight="800" font-family="system-ui">⭐ 50 Puan</text>
  <!-- Orta 6/6 Görsel Tahta -->
  <rect x="130" y="16" width="244" height="292" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Koordinat / Grafik Çizimi -->
  <line x1="156" y1="220" x2="352" y2="220" stroke="#64748b" stroke-width="2"/>
  <line x1="254" y1="60" x2="254" y2="250" stroke="#64748b" stroke-width="2"/>
  <path d="M168 232 Q254 88 340 120" fill="none" stroke="#2563eb" stroke-width="3.5"/>
  <circle cx="254" cy="146" r="7" fill="#f97316"/>
  <rect x="150" y="266" width="204" height="26" rx="8" fill="#f3e8ff"/>
  <text x="252" y="283" text-anchor="middle" fill="#6b21a8" font-size="9.5" font-weight="700" font-family="system-ui">6/6 Kareli Model &amp; Grafik Tahtası</text>
  <!-- Sağ 6/6 Çözüm & Dönüt -->
  <rect x="386" y="16" width="240" height="214" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="400" y="40" fill="#0f172a" font-size="11" font-weight="800" font-family="system-ui">Adım Adım Çözüm</text>
  <rect x="400" y="54" width="212" height="30" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="412" y="73" fill="#1e40af" font-size="9.5" font-weight="700" font-family="system-ui">1. Verilenleri belirle</text>
  <rect x="400" y="92" width="212" height="30" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="412" y="111" fill="#0f172a" font-size="9.5" font-weight="600" font-family="system-ui">2. Eşitliği kur</text>
  <rect x="400" y="130" width="212" height="30" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="412" y="149" fill="#0f172a" font-size="9.5" font-weight="600" font-family="system-ui">3. Sonucu doğrula</text>
  <!-- Sağ Alt Dönüt -->
  <rect x="386" y="240" width="240" height="68" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="400" y="266" fill="#14532d" font-size="10" font-weight="800" font-family="system-ui">✅ Doğru çözüm adımı!</text>
  <text x="400" y="286" fill="#166534" font-size="8.5" font-family="system-ui">Sol dikey menü + dengeli 6/6 tahta.</text>
  <!-- Alt Gezinti -->
  <rect x="130" y="320" width="76" height="28" rx="9" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="168" y="338" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700" font-family="system-ui">← Önceki</text>
  <rect x="534" y="320" width="92" height="28" rx="9" fill="#2563eb"/>
  <text x="580" y="338" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800" font-family="system-ui">Sonraki →</text>
</svg>`
  },

  // ===================== 4 YENİ SKILL ŞABLONU (ORİJİNAL 5 ŞABLONA DOKUNULMADAN EKLENDİ) =====================
  {
    id: 'skill_frontend_design',
    name: 'frontend-design',
    skillName: 'frontend-design',
    layoutLabel: 'Editoryal Asimetrik · Serif + Sans',
    layoutType: 'left_stage',
    description:
      'frontend-design skill ilkeleriyle oluşturuldu: Klişelerden uzak editoryal tipografi (Georgia serif başlık + temiz sans gövde), tek güçlü Prusya mavisi vurgu, disiplinli boşluk ve net yapısal hiyerarşi.',
    palette: ['#f7f8fa', '#141923', '#1d4ed8', '#166534'],
    vars: {
      arkaplan: '#f7f8fa',
      yuzey: '#ffffff',
      metin: '#141923',
      ikincil: '#4b5563',
      cizgi: '#d8dde6',
      tema: '#1d4ed8',
      vurgu: '#1d4ed8',
      vurguKoyu: '#1e3a8a',
      dogru: '#166534',
      dogruAcik: '#ecfdf5',
      yanlis: '#b91c1c',
      yanlisAcik: '#fef2f2',
      bilgiAcik: '#eff6ff',
      hudBg: 'rgba(255,255,255,0.96)',
      sahneBg: '#ffffff',
      kapakBg: 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
      isDark: false
    },
    promptGuide:
      'SKILL: frontend-design. Klişe kart yığınlarından kaçın; Georgia serif başlıklar + yalın sans-serif gövde, geniş nefes alan boşluklar, ince yapısal çizgiler (#d8dde6), tek güçlü vurgu rengi (#1d4ed8) ve aktif, sade Türkçe mikro-metin kullan.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="360" rx="12" fill="#f7f8fa"/>
  <!-- Minimal Editoryal Üst Şerit -->
  <rect x="0" y="0" width="640" height="44" fill="#ffffff"/>
  <line x1="0" y1="44" x2="640" y2="44" stroke="#d8dde6" stroke-width="1"/>
  <text x="24" y="27" fill="#141923" font-size="13" font-weight="700" font-family="Georgia, serif">frontend-design</text>
  <line x1="150" y1="14" x2="150" y2="30" stroke="#d8dde6"/>
  <text x="166" y="26" fill="#1d4ed8" font-size="10" font-weight="700" font-family="system-ui">1. İncele</text>
  <text x="232" y="26" fill="#6b7280" font-size="10" font-family="system-ui">2. Karşılaştır</text>
  <text x="316" y="26" fill="#6b7280" font-size="10" font-family="system-ui">3. Değerlendir</text>
  <rect x="546" y="12" width="70" height="20" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="581" y="26" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700" font-family="system-ui">40 puan</text>
  <!-- Asimetrik Editoryal İçerik -->
  <rect x="24" y="60" width="372" height="244" rx="6" fill="#ffffff" stroke="#d8dde6"/>
  <text x="44" y="96" fill="#141923" font-size="22" font-weight="700" font-family="Georgia, serif">Millî Mücadele Kongreleri</text>
  <line x1="44" y1="110" x2="128" y2="110" stroke="#1d4ed8" stroke-width="3"/>
  <text x="44" y="132" fill="#4b5563" font-size="10.5" font-family="system-ui">Yalın tipografi, tek güçlü vurgu ve okunaklı zaman akışı.</text>
  <!-- Temiz Zaman Hattı -->
  <line x1="60" y1="204" x2="360" y2="204" stroke="#141923" stroke-width="2"/>
  <circle cx="88" cy="204" r="7" fill="#1d4ed8"/><text x="88" y="228" text-anchor="middle" fill="#141923" font-size="9.5" font-weight="700" font-family="system-ui">Amasya</text>
  <circle cx="210" cy="204" r="7" fill="#1d4ed8"/><text x="210" y="228" text-anchor="middle" fill="#141923" font-size="9.5" font-weight="700" font-family="system-ui">Erzurum</text>
  <circle cx="332" cy="204" r="7" fill="#166534"/><text x="332" y="228" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700" font-family="system-ui">Sivas</text>
  <rect x="44" y="254" width="332" height="32" rx="4" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="56" y="274" fill="#334155" font-size="9.5" font-family="system-ui">Her öğe tek bir iş yapar; süsleme yerine bilgi mimarisi öne çıkar.</text>
  <!-- Sağ Sakin Karar Sütunu -->
  <rect x="412" y="60" width="204" height="176" rx="6" fill="#ffffff" stroke="#d8dde6"/>
  <text x="428" y="84" fill="#141923" font-size="12" font-weight="700" font-family="Georgia, serif">Kararı seçin</text>
  <rect x="428" y="98" width="172" height="34" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="438" y="119" fill="#1e3a8a" font-size="9.5" font-weight="700" font-family="system-ui">Ulusal sınırlar içinde vatan</text>
  <rect x="428" y="140" width="172" height="34" rx="4" fill="#ffffff" stroke="#d8dde6"/>
  <text x="438" y="161" fill="#374151" font-size="9.5" font-family="system-ui">Manda ve himaye reddi</text>
  <rect x="428" y="182" width="172" height="34" rx="4" fill="#ffffff" stroke="#d8dde6"/>
  <text x="438" y="203" fill="#374151" font-size="9.5" font-family="system-ui">Temsil Heyeti kuruluşu</text>
  <!-- Sağ Alt Sakin Dönüt -->
  <rect x="412" y="246" width="204" height="58" rx="6" fill="#ecfdf5" stroke="#166534"/>
  <text x="426" y="270" fill="#166534" font-size="10" font-weight="700" font-family="system-ui">Doğru değerlendirme</text>
  <text x="426" y="288" fill="#15803d" font-size="8.8" font-family="system-ui">Sivas Kongresi tüm cemiyetleri birleştirdi.</text>
  <!-- Alt Gezinti -->
  <rect x="24" y="318" width="84" height="28" rx="4" fill="#ffffff" stroke="#d8dde6"/>
  <text x="66" y="336" text-anchor="middle" fill="#4b5563" font-size="9.5" font-weight="600" font-family="system-ui">Önceki</text>
  <rect x="524" y="318" width="92" height="28" rx="4" fill="#1d4ed8"/>
  <text x="570" y="336" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700" font-family="system-ui">Devam et</text>
</svg>`
  },
  {
    id: 'skill_canvas_design',
    name: 'canvas-design',
    skillName: 'canvas-design',
    layoutLabel: 'Canlı 2B Canvas Gözlemevi · %90 Görsel',
    layoutType: 'top_stage',
    description:
      'canvas-design skill felsefesiyle ("Chromatic Observation") oluşturuldu: Retina çözünürlüklü canlı animasyonlu HTML5 <canvas>, sistematik bilimsel gözlem çizgileri, minimal klinik etiketler ve anlık sürgü kontrolü.',
    palette: ['#f4f3ee', '#1c1d21', '#0369a1', '#c2410c'],
    vars: {
      arkaplan: '#f4f3ee',
      yuzey: '#fbfaf6',
      metin: '#1c1d21',
      ikincil: '#57585f',
      cizgi: '#d6d3c9',
      tema: '#0369a1',
      vurgu: '#c2410c',
      vurguKoyu: '#9a3412',
      dogru: '#15803d',
      dogruAcik: '#dcfce7',
      yanlis: '#b91c1c',
      yanlisAcik: '#fee2e2',
      bilgiAcik: '#e0f2fe',
      hudBg: 'rgba(251,250,246,0.95)',
      sahneBg: '#f9f8f4',
      kapakBg: 'radial-gradient(circle at 22% 28%, rgba(3,105,161,0.12), transparent 48%), linear-gradient(135deg, #f4f3ee 0%, #eae7dc 100%)',
      isDark: false
    },
    promptGuide:
      'SKILL: canvas-design. Müze/bilimsel atlas estetiği: %90 görsel ifade, %10 özlü klinik etiket. Arşiv kremi (#f4f3ee), kömür (#1c1d21), bilimsel mavi (#0369a1) ve kızıl-turuncu (#c2410c). Canlı HTML5 <canvas> üzerinde requestAnimationFrame ile akıcı geometrik/bilimsel görselleştirme yap.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="360" rx="12" fill="#f4f3ee"/>
  <!-- Arşiv Çerçevesi -->
  <rect x="16" y="16" width="608" height="328" rx="8" fill="#fbfaf6" stroke="#d6d3c9" stroke-width="1.5"/>
  <!-- Üst Klinik Başlık -->
  <text x="32" y="40" fill="#1c1d21" font-size="11" font-weight="800" font-family="monospace">canvas-design · GÖZLEM 01</text>
  <text x="608" y="40" text-anchor="end" fill="#0369a1" font-size="10" font-weight="700" font-family="monospace">CANLI HTML5 CANVAS · 60 FPS</text>
  <line x1="32" y1="50" x2="608" y2="50" stroke="#d6d3c9"/>
  <!-- Geniş Canvas Alanı -->
  <rect x="32" y="62" width="576" height="194" rx="6" fill="#f4f3ee" stroke="#d6d3c9"/>
  <!-- Eşmerkezli Gözlem Çemberleri + Dalga Eğrileri -->
  <circle cx="176" cy="159" r="72" fill="none" stroke="#cbd5e1" stroke-width="1"/>
  <circle cx="176" cy="159" r="50" fill="none" stroke="#0369a1" stroke-width="1.5" stroke-dasharray="4 4"/>
  <circle cx="176" cy="159" r="26" fill="#0369a1" fill-opacity="0.14" stroke="#0369a1" stroke-width="2"/>
  <circle cx="226" cy="159" r="6" fill="#c2410c"/>
  <path d="M264 159 Q304 92 344 159 T424 159 T504 159 T584 159" fill="none" stroke="#0369a1" stroke-width="3"/>
  <path d="M264 159 Q304 122 344 159 T424 159 T504 159 T584 159" fill="none" stroke="#c2410c" stroke-width="2" stroke-dasharray="6 4"/>
  <line x1="260" y1="159" x2="592" y2="159" stroke="#94a3b8" stroke-width="1"/>
  <text x="580" y="82" text-anchor="end" fill="#57585f" font-size="9" font-family="monospace">λ = 120px · f = 2.4 Hz</text>
  <!-- Alt Minimal Kontrol Şeridi -->
  <text x="36" y="282" fill="#1c1d21" font-size="10" font-weight="700" font-family="system-ui">Frekans</text>
  <rect x="92" y="274" width="130" height="8" rx="4" fill="#d6d3c9"/><rect x="92" y="274" width="84" height="8" rx="4" fill="#0369a1"/>
  <text x="248" y="282" fill="#1c1d21" font-size="10" font-weight="700" font-family="system-ui">Genlik</text>
  <rect x="294" y="274" width="130" height="8" rx="4" fill="#d6d3c9"/><rect x="294" y="274" width="96" height="8" rx="4" fill="#c2410c"/>
  <rect x="460" y="266" width="148" height="28" rx="6" fill="#1c1d21"/>
  <text x="534" y="284" text-anchor="middle" fill="#fbfaf6" font-size="9.5" font-weight="700" font-family="system-ui">Gözlemi Doğrula</text>
  <text x="36" y="324" fill="#57585f" font-size="9.5" font-family="system-ui">Canlı örnekte sürgüleri oynatarak dalga ve yörünge ilişkisini anlık görebilirsiniz.</text>
</svg>`
  },
  {
    id: 'skill_threejs',
    name: 'threejs-skills',
    skillName: 'threejs-skills',
    layoutLabel: 'Gerçek 3B WebGL Sahne · OrbitControls',
    layoutType: 'left_stage',
    description:
      'threejs-skills rehberiyle oluşturuldu: Yerel Three.js WebGLRenderer, PBR materyaller, çoklu ışıklandırma, OrbitControls ile 360° döndürülebilir gerçek 3B model ve canlı kamera odaklanması.',
    palette: ['#090d1a', '#38bdf8', '#fbbf24', '#34d399'],
    vars: {
      arkaplan: '#090d1a',
      yuzey: '#11182c',
      metin: '#f8fafc',
      ikincil: '#94a3b8',
      cizgi: '#1e2b4a',
      tema: '#38bdf8',
      vurgu: '#fbbf24',
      vurguKoyu: '#b45309',
      dogru: '#34d399',
      dogruAcik: '#064e3b',
      yanlis: '#f87171',
      yanlisAcik: '#450a0a',
      bilgiAcik: '#0c2748',
      hudBg: 'rgba(17,24,44,0.92)',
      sahneBg: '#060a14',
      kapakBg: 'radial-gradient(circle at 30% 30%, rgba(56,189,248,0.22), transparent 50%), linear-gradient(135deg, #090d1a 0%, #11182c 100%)',
      isDark: true
    },
    promptGuide:
      'SKILL: threejs-skills. Gerçek yerel Three.js (WebGLRenderer, setPixelRatio, OrbitControls, HemisphereLight + DirectionalLight + PointLight, PBR MeshStandardMaterial, frame-rate-independent delta animasyonu) ile 360 derece döndürülebilir 3B etkileşimli eğitim sahnesi kur.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g3d" cx="42%" cy="48%" r="55%"><stop offset="0%" stop-color="#172554"/><stop offset="100%" stop-color="#060a14"/></radialGradient>
    <radialGradient id="nuc" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></radialGradient>
  </defs>
  <rect width="640" height="360" rx="12" fill="#090d1a"/>
  <!-- 3B Viewport Alanı -->
  <rect x="16" y="16" width="398" height="328" rx="14" fill="url(#g3d)" stroke="#1e2b4a" stroke-width="1.5"/>
  <rect x="28" y="28" width="154" height="22" rx="11" fill="#0c2748" stroke="#38bdf8"/>
  <text x="105" y="43" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" font-family="monospace">threejs-skills · WebGL 3B</text>
  <!-- 3B Atom Yörüngeleri -->
  <ellipse cx="215" cy="182" rx="126" ry="44" transform="rotate(-24 215 182)" fill="none" stroke="#38bdf8" stroke-width="2" stroke-opacity="0.75"/>
  <ellipse cx="215" cy="182" rx="126" ry="44" transform="rotate(34 215 182)" fill="none" stroke="#34d399" stroke-width="2" stroke-opacity="0.75"/>
  <ellipse cx="215" cy="182" rx="126" ry="44" transform="rotate(90 215 182)" fill="none" stroke="#a78bfa" stroke-width="1.8" stroke-opacity="0.6"/>
  <circle cx="215" cy="182" r="28" fill="url(#nuc)"/>
  <circle cx="204" cy="174" r="9" fill="#ef4444"/><circle cx="224" cy="188" r="9" fill="#38bdf8"/>
  <circle cx="322" cy="136" r="8" fill="#38bdf8"/>
  <circle cx="118" cy="222" r="8" fill="#34d399"/>
  <text x="215" y="328" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui">Fare ile sürükleyerek 360° döndür · Tekerlek ile yakınlaş</text>
  <!-- Sağ 3B Kontrol Paneli -->
  <rect x="426" y="16" width="198" height="328" rx="14" fill="#11182c" stroke="#1e2b4a" stroke-width="1.5"/>
  <text x="442" y="44" fill="#f8fafc" font-size="12" font-weight="800" font-family="system-ui">3B Atom Modeli</text>
  <text x="442" y="62" fill="#94a3b8" font-size="9" font-family="system-ui">Parçaya tıkla, kamera odaklansın</text>
  <rect x="442" y="78" width="166" height="34" rx="8" fill="#0c2748" stroke="#38bdf8"/>
  <text x="454" y="99" fill="#7dd3fc" font-size="10" font-weight="700" font-family="system-ui">🔴 Proton (+) · Çekirdek</text>
  <rect x="442" y="120" width="166" height="34" rx="8" fill="#172038" stroke="#263450"/>
  <text x="454" y="141" fill="#e2e8f0" font-size="10" font-weight="700" font-family="system-ui">⚪ Nötron (0) · Çekirdek</text>
  <rect x="442" y="162" width="166" height="34" rx="8" fill="#172038" stroke="#263450"/>
  <text x="454" y="183" fill="#e2e8f0" font-size="10" font-weight="700" font-family="system-ui">🔵 Elektron (-) · Yörünge</text>
  <rect x="442" y="216" width="166" height="70" rx="10" fill="#064e3b" stroke="#34d399"/>
  <text x="454" y="238" fill="#6ee7b7" font-size="9.5" font-weight="800" font-family="system-ui">✓ Canlı WebGL Demo</text>
  <text x="454" y="256" fill="#d1fae5" font-size="8.5" font-family="system-ui">Gerçek Three.js ile 3B sahne</text>
  <text x="454" y="272" fill="#d1fae5" font-size="8.5" font-family="system-ui">çevrimdışı olarak çalışır.</text>
  <rect x="442" y="300" width="166" height="28" rx="8" fill="#fbbf24"/>
  <text x="525" y="318" text-anchor="middle" fill="#090d1a" font-size="9.5" font-weight="800" font-family="system-ui">3B Testi Başlat</text>
</svg>`
  },
  {
    id: 'skill_meb_svg_stage',
    name: 'meb-svg-stage-design',
    skillName: 'meb-svg-stage-design',
    layoutLabel: 'Çok Katmanlı MEB SVG · Turkuaz & Lacivert',
    layoutType: 'left_stage',
    description:
      'meb-svg-stage-design skill standartlarıyla oluşturuldu: Çok katmanlı gradyanlı inline SVG akıllı şehir/ders sahnesi, tıklanabilir SVG bölgeleri, artan bilişsel etaplar, WCAG 2.1 AA erişilebilirlik ve SCORM 1.2.',
    palette: ['#f0fdfa', '#0d9488', '#1e3a5f', '#d97706'],
    vars: {
      arkaplan: '#f0fdfa',
      yuzey: '#ffffff',
      metin: '#132a3e',
      ikincil: '#476278',
      cizgi: '#99f6e4',
      tema: '#0d9488',
      vurgu: '#d97706',
      vurguKoyu: '#b45309',
      dogru: '#059669',
      dogruAcik: '#d1fae5',
      yanlis: '#dc2626',
      yanlisAcik: '#fee2e2',
      bilgiAcik: '#ccfbf1',
      hudBg: 'rgba(255,255,255,0.94)',
      sahneBg: '#f0fdfa',
      kapakBg: 'radial-gradient(circle at 18% 22%, rgba(13,148,136,0.18), transparent 48%), radial-gradient(circle at 82% 78%, rgba(217,119,6,0.16), transparent 46%), linear-gradient(135deg, #f0fdfa 0%, #e0f2fe 100%)',
      isDark: false
    },
    promptGuide:
      'SKILL: meb-svg-stage-design. Turkuaz (#0d9488), Anadolu laciverti (#1e3a5f) ve kehribar (#d97706) paletiyle çok katmanlı gradyanlı inline SVG eğitim sahnesi, kontrastlı etiket pilleri, artan bilişsel etaplar (Keşfet → Sınıfla → Uygula → Değerlendir) ve tam WCAG 2.1 AA erişilebilirlik uygula.',
    previewSvg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="mebSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ccfbf1"/><stop offset="100%" stop-color="#f0fdfa"/></linearGradient>
  </defs>
  <rect width="640" height="360" rx="12" fill="#f0fdfa"/>
  <!-- Üst MEB HUD -->
  <rect x="0" y="0" width="640" height="40" fill="#1e3a5f"/>
  <text x="18" y="25" fill="#ffffff" font-size="10.5" font-weight="800" font-family="system-ui">meb-svg-stage-design · TYMM 16:9</text>
  <rect x="260" y="10" width="68" height="20" rx="10" fill="#0d9488"/>
  <text x="294" y="23" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="system-ui">1. Keşfet</text>
  <rect x="334" y="10" width="68" height="20" rx="10" fill="#d97706"/>
  <text x="368" y="23" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="700" font-family="system-ui">2. Sınıfla</text>
  <rect x="408" y="10" width="76" height="20" rx="10" fill="#2b4c77"/>
  <text x="446" y="23" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-weight="700" font-family="system-ui">3. Değerlendir</text>
  <rect x="546" y="10" width="78" height="20" rx="10" fill="#fef3c7"/>
  <text x="585" y="23" text-anchor="middle" fill="#92400e" font-size="9" font-weight="800" font-family="system-ui">🔊 WCAG AA</text>
  <!-- Çok Katmanlı Akıllı Şehir SVG Sahnesi -->
  <rect x="16" y="52" width="370" height="258" rx="14" fill="#ffffff" stroke="#99f6e4" stroke-width="1.5"/>
  <rect x="26" y="62" width="350" height="204" rx="10" fill="url(#mebSky)"/>
  <!-- Binalar & Etiketler -->
  <rect x="48" y="142" width="74" height="106" rx="8" fill="#1e3a5f"/>
  <rect x="58" y="156" width="18" height="18" rx="3" fill="#99f6e4"/><rect x="86" y="156" width="18" height="18" rx="3" fill="#99f6e4"/>
  <rect x="46" y="122" width="78" height="18" rx="9" fill="#0d9488"/>
  <text x="85" y="134" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="800" font-family="system-ui">🎓 Eğitim</text>
  <rect x="158" y="120" width="84" height="128" rx="8" fill="#0f766e"/>
  <rect x="190" y="138" width="20" height="6" rx="2" fill="#fff"/><rect x="197" y="131" width="6" height="20" rx="2" fill="#fff"/>
  <rect x="160" y="100" width="80" height="18" rx="9" fill="#d97706"/>
  <text x="200" y="112" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="800" font-family="system-ui">🏥 Sağlık</text>
  <rect x="274" y="158" width="78" height="90" rx="8" fill="#0284c7"/>
  <rect x="274" y="138" width="78" height="18" rx="9" fill="#1e3a5f"/>
  <text x="313" y="150" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="800" font-family="system-ui">🚌 Ulaşım</text>
  <rect x="26" y="244" width="350" height="22" rx="4" fill="#1e3a5f" fill-opacity="0.15"/>
  <rect x="26" y="274" width="350" height="26" rx="8" fill="#ccfbf1"/>
  <text x="38" y="291" fill="#132a3e" font-size="9.5" font-weight="700" font-family="system-ui">Katmanlı SVG Sahne: Şehirdeki bilişim alanlarını keşfet</text>
  <!-- Sağ Kontrol & Kalıcı Dönüt -->
  <rect x="398" y="52" width="226" height="186" rx="14" fill="#ffffff" stroke="#99f6e4" stroke-width="1.5"/>
  <text x="412" y="76" fill="#132a3e" font-size="11.5" font-weight="800" font-family="system-ui">Akıllı Şehir Görevi</text>
  <rect x="412" y="90" width="198" height="30" rx="8" fill="#d1fae5" stroke="#059669"/>
  <text x="424" y="109" fill="#065f46" font-size="9.5" font-weight="700" font-family="system-ui">✓ EBA &amp; Akıllı Tahta → Eğitim</text>
  <rect x="412" y="128" width="198" height="30" rx="8" fill="#ffffff" stroke="#99f6e4"/>
  <text x="424" y="147" fill="#132a3e" font-size="9.5" font-weight="600" font-family="system-ui">e-Nabız &amp; MHRS → Sağlık</text>
  <rect x="412" y="166" width="198" height="30" rx="8" fill="#ffffff" stroke="#99f6e4"/>
  <text x="424" y="185" fill="#132a3e" font-size="9.5" font-weight="600" font-family="system-ui">GPS &amp; Akıllı Kart → Ulaşım</text>
  <rect x="398" y="246" width="226" height="64" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
  <text x="412" y="270" fill="#065f46" font-size="10" font-weight="800" font-family="system-ui">✓ Erişilebilir Kalıcı Dönüt</text>
  <text x="412" y="288" fill="#047857" font-size="8.5" font-family="system-ui">Renk + simge + açıklayıcı MEB dönütü.</text>
  <!-- Alt Gezinti -->
  <rect x="16" y="320" width="76" height="28" rx="9" fill="#ffffff" stroke="#99f6e4"/>
  <text x="54" y="338" text-anchor="middle" fill="#476278" font-size="9.5" font-weight="700" font-family="system-ui">← Önceki</text>
  <rect x="532" y="320" width="92" height="28" rx="9" fill="#d97706"/>
  <text x="578" y="338" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800" font-family="system-ui">Sonraki →</text>
</svg>`
  }
];

export function getStageThemeById(id) {
  return STAGE_THEMES.find((t) => t.id === id) || STAGE_THEMES[0];
}
