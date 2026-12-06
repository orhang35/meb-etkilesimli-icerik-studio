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
  }
];

export function getStageThemeById(id) {
  return STAGE_THEMES.find((t) => t.id === id) || STAGE_THEMES[0];
}
