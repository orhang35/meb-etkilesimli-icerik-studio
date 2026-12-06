export const SUBJECT_TEMPLATES = [
  // ===================== BİLİŞİM TEKNOLOJİLERİ =====================
  {
    id: 'bilisim_lab',
    subjectGroup: 'Bilişim Teknolojileri',
    matchKeywords: ['bilişim', 'yazılım', 'robotik', 'yapay zekâ', 'yapay zeka'],
    name: '💻 Bilgisayar Laboratuvarı & Donanım Atölyesi',
    badge: 'Bilişim',
    accentColor: '#0ea5e9',
    summary: 'Teknoloji HUD arayüzü, bileşen/devre kartları, sesli yönerge, canlı sistem test monitörü ve yazdırılabilir başarı sertifikası.',
    features: ['Teknoloji HUD & LED göstergeler', '🔊 Sesli yönerge & efekt aç/kapa', '🖨️ Yazdırılabilir sistem raporu'],
    promptBlueprint: `DERS ŞABLONU — BİLGİSAYAR LABORATUVARI & DONANIM ATÖLYESİ (ZENGİN SÜRÜM):
- Görsel Tema: Modern teknoloji atölyesi estetiği (koyu lacivert/slate başlık paneli + camgöbeği #0ea5e9 ve zümrüt #10b981 vurgular, hafif ızgara dokulu laboratuvar kartları).
- Üst Araç Çubuğu: "🔊 Sesli Oku" (window.speechSynthesis tr-TR ile mevcut görevi okur), "🔇/🔔 Ses Efektleri" ve canlı "Sistem Sağlık / İlerleme LED Çubuğu" bulunsun.
- Düzen: Sol/üst alanda etkileşimli "Sistem / Laboratuvar Ekranı" (öğrenci doğru parçaları seçtikçe veya eşleştirdikçe sistemin modülleri yeşil LED ışığı ve animasyonla aktifleşsin), sağ/alt alanda görev ve kontrol paneli.
- Etkileşim: Her bileşen/kavram için özel SVG teknik ikon, "⚡ Sistemi Test Et / Çalıştır" butonu, adım adım teknik geri bildirim ve sonunda kazanılan rozetleri, pekiştirilecek noktaları gösteren + "🖨️ Başarı Raporunu Yazdır" (window.print) butonlu kapanış ekranı.`
  },
  {
    id: 'bilisim_algo',
    subjectGroup: 'Bilişim Teknolojileri',
    matchKeywords: ['bilişim', 'yazılım', 'robotik', 'yapay zekâ', 'yapay zeka'],
    name: '🧩 Algoritma & Blok Kodlama Macerası',
    badge: 'Bilişim',
    accentColor: '#8b5cf6',
    summary: 'Renkli komut/akış blokları dizme, "▶ Çalıştır" ile adım adım canlı simülasyon, hata ayıklama ve sesli yönerge.',
    features: ['Scratch tarzı renkli bloklar', '▶ Adım adım canlı çalıştırma', '🐞 Görsel hata ayıklama & 🖨️ özet'],
    promptBlueprint: `DERS ŞABLONU — ALGORİTMA & BLOK KODLAMA MACERASI (ZENGİN SÜRÜM):
- Görsel Tema: Scratch/Blockly esintili renkli komut blokları (#8b5cf6 mor, #3b82f6 mavi, #f59e0b turuncu, #10b981 yeşil) ve temiz görsel sahne.
- Üst Araç Çubuğu: "🔊 Görevi Dinle" (tr-TR TTS), hız seçici (Yavaş / Normal) ve görev seviye haritası bulunsun.
- Düzen: Sol tarafta komut/akış bloğu havuzu ve sıralama çalışma alanı (tıklama + yukarı/aşağı erişilebilir kontroller + blok silme), sağ tarafta canlı ızgara veya akış şeması sahnesi.
- Etkileşim: Öğrenci blokları dizip "▶ Çalıştır" veya "⏭ Adım Adım" butonuna bastığında her blok sırayla sarı çerçeveyle vurgulanarak görsel sahnede canlansın; hata varsa tam hangi blokta sorun olduğunu gösteren "🐞 Hata Ayıklama İpucu" çıksın; bitişte "🖨️ Algoritma Özetini Yazdır" butonu yer alsın.`
  },
  {
    id: 'bilisim_dedektif',
    subjectGroup: 'Bilişim Teknolojileri',
    matchKeywords: ['bilişim', 'yazılım', 'robotik', 'yapay zekâ', 'yapay zeka'],
    name: '🛡️ Dijital Dedektif & Siber Güvenlik Görevi',
    badge: 'Bilişim',
    accentColor: '#10b981',
    summary: 'Gerçekçi ekran/mesaj/vaka dosyaları, risk ölçer, sesli ipucu, güvenlik raporu ve dijital vatandaşlık rozetleri.',
    features: ['Gerçekçi vaka/ekran kartları', 'Güvenlik Risk Ölçeri (SVG)', '🏅 Rozetler & 🖨️ Güvenlik Karnesi'],
    promptBlueprint: `DERS ŞABLONU — DİJİTAL DEDEKTİF & SİBER GÜVENLİK GÖREVİ (ZENGİN SÜRÜM):
- Görsel Tema: Dijital güvenlik merkezi görünümü (#0f172a başlık, #10b981 güvenli, #ef4444 tehdit, #f59e0b uyarı vurguları).
- Üst Araç Çubuğu: "🔊 Vakayı Dinle" (tr-TR TTS), canlı SVG "Güvenlik Seviyesi Ölçeri" ve vaka dosyası ilerleme rozetleri.
- Düzen: Ortada gerçekçi bir ekran/mesaj/e-posta/parola vaka kartı (şüpheli ipuçları vurgulanabilir), altta inceleme büyüteci ("🔍 İpucunu İncele") ve gerekçeli karar seçenekleri.
- Etkileşim: Her karar sonrası neden güvenli veya riskli olduğunu madde madde açıklayan "📋 Güvenlik Raporu" açılsın; sonda kazanılan dijital vatandaşlık rozetleri ve "🖨️ Güvenlik Karnesini Yazdır" butonu bulunsun.`
  },

  // ===================== FEN BİLİMLERİ =====================
  {
    id: 'fen_lab',
    subjectGroup: 'Fen Bilimleri',
    matchKeywords: ['fen', 'fizik', 'kimya', 'biyoloji', 'çevre', 'astronomi'],
    name: '🔬 Sanal Fen Laboratuvarı & Deney Masası',
    badge: 'Fen',
    accentColor: '#059669',
    summary: 'Canlı deney düzeneği, değişken sürgüleri, anlık ölçüm göstergeleri, hipotez testi ve yazdırılabilir deney föyü.',
    features: ['Canlı deney düzeneği & göstergeler', 'Değişken sürgüleri + veri kaydetme', '🖨️ Yazdırılabilir deney raporu'],
    promptBlueprint: `DERS ŞABLONU — SANAL FEN LABORATUVARI & DENEY MASASI (ZENGİN SÜRÜM):
- Görsel Tema: Ferah modern bilim laboratuvarı (#ecfdf5 açık yeşil/beyaz zemin, #059669 bilim yeşili ve #0284c7 deney mavisi vurgular).
- Üst Araç Çubuğu: "🔊 Yönergeyi Dinle" (tr-TR TTS), "Hipotez → Deney → Çıkarım" 3 adımlı bilimsel süreç göstergesi ve ses efekti aç/kapa.
- Düzen: Sol/üstte büyük, canlı tepki veren deney düzeneği (Canvas/SVG veya 3B + canlı termometre/dinamometre/ibreli gösterge), sağda "Deney Kontrol Paneli" (en az 2 değişken sürgüsü, başlat/sıfırla, "📌 Ölçümü Tabloya Kaydet"), altta "Gözlem & Ölçüm Kayıt Tablosu".
- Etkileşim: Öğrenci önce kısa bir hipotez seçsin, değişkenleri değiştirip sonucu canlı gözlemleyerek tabloya en az 2 ölçüm kaydetsin, sonunda 2-3 bilimsel çıkarım sorusunu çözüp "🖨️ Deney Raporunu Yazdır" butonuyla özet alabilsin.`
  },
  {
    id: 'fen_atlas',
    subjectGroup: 'Fen Bilimleri',
    matchKeywords: ['fen', 'fizik', 'kimya', 'biyoloji', 'çevre', 'astronomi'],
    name: '🧬 Canlı Model & Bilimsel Keşif Atlası',
    badge: 'Fen',
    accentColor: '#0284c7',
    summary: 'Tıklanabilir parçalı görsel/3B model, etiket aç/kapa, sesli açıklama, Keşfet + Görev modları ve kavram özeti.',
    features: ['Tıklanabilir katmanlı model', '🔍 Keşfet + 🎯 Görev modları', '🔊 Sesli anlatım & 🖨️ kavram kartı'],
    promptBlueprint: `DERS ŞABLONU — CANLI MODEL & BİLİMSEL KEŞİF ATLASI (ZENGİN SÜRÜM):
- Görsel Tema: Modern bilim ansiklopedisi / atlas tasarımı (#f0f9ff zemin, #0284c7 okyanus mavisi, #7c3aed vurgu).
- Üst Araç Çubuğu: "🔍 Keşfet Modu" ve "🎯 Kendini Dene Modu" sekmeleri, "🏷️ Etiketleri Göster/Gizle" anahtarı ve "🔊 Açıklamayı Dinle" (tr-TR TTS) butonu.
- Düzen: Ortada büyük, tıklanabilir ve klavye erişimli parçalara sahip detaylı görsel/3B model; yanda seçilen parçanın adını, görevini, günlük yaşam bağlantısını ve "Bunu Biliyor muydun?" bilgisini gösteren detay kartı.
- Etkileşim: Keşfet modunda incelenen her parça yeşil tikle işaretlensin; Görev modunda sistem bir parçanın görevini sorup öğrenciden doğru parçayı bulmasını istesin; bitişte "🖨️ Kavram Atlasını Yazdır" özeti sunulsun.`
  },
  {
    id: 'fen_ekosistem',
    subjectGroup: 'Fen Bilimleri',
    matchKeywords: ['fen', 'fizik', 'kimya', 'biyoloji', 'çevre', 'astronomi'],
    name: '🌍 Doğa & Süreç Döngüsü Simülatörü',
    badge: 'Fen',
    accentColor: '#16a34a',
    summary: 'Hareketli doğa/süreç sahnesi, etki faktörü butonları, canlı denge göstergesi, sesli anlatım ve gözlem günlüğü.',
    features: ['Animasyonlu süreç/döngü sahnesi', 'Canlı denge/etki göstergeleri', '📓 Gözlem günlüğü & 🖨️ özet'],
    promptBlueprint: `DERS ŞABLONU — DOĞA & SÜREÇ DÖNGÜSÜ SİMÜLATÖRÜ (ZENGİN SÜRÜM):
- Görsel Tema: Canlı doğa ve bilim paleti (gökyüzü mavisi, doğa yeşili, güneş sarısı).
- Üst Araç Çubuğu: "🔊 Sahneyi Dinle" (tr-TR TTS), Oynat/Duraklat kontrolü ve canlı denge/durum göstergeleri.
- Düzen: Merkezde konunun sürecini/döngüsünü canlı gösteren animasyonlu sahne (Canvas/SVG veya 3B), altında aşama zaman çubuğu ve "Etkiyi Değiştir" butonları/sürgüleri, yanda "📓 Gözlem Günlüğü".
- Etkileşim: Öğrenci süreçteki bir faktörü değiştirdiğinde sahnenin görsel tepkisini anlık görsün, "Neden böyle oldu?" bilimsel açıklaması gözlem günlüğüne eklensin ve sonda pekiştirme soruları + "🖨️ Gözlem Günlüğünü Yazdır" butonu yer alsın.`
  },

  // ===================== MATEMATİK =====================
  {
    id: 'mat_manipulatif',
    subjectGroup: 'Matematik',
    matchKeywords: ['matematik', 'geometri'],
    name: '📐 Görsel Model & Manipülatif Tahtası',
    badge: 'Matematik',
    accentColor: '#2563eb',
    summary: 'Kareli matematik tahtası, sürgü/butonla canlı değişen görsel model, anlık sembol eşleşmesi ve "Hedefi Kur" görevleri.',
    features: ['Kareli tahta & canlı görsel model', 'Model ↔ Sembol anlık senkron', '🎯 Hedefi Kur modu & 🖨️ çalışma özeti'],
    promptBlueprint: `DERS ŞABLONU — GÖRSEL MODEL & MANİPÜLATİF TAHTASI (ZENGİN SÜRÜM):
- Görsel Tema: Temiz matematik defteri / kareli tahta estetiği (ince kareli CSS arka plan, net #2563eb mavi, #f97316 turuncu ve #16a34a yeşil vurgular).
- Üst Araç Çubuğu: "🔧 Serbest Keşif" ve "🎯 Hedefi Oluştur" mod geçişi, "🔊 Yönergeyi Dinle" (tr-TR TTS) ve ilerleme rozetleri.
- Düzen: Üstte etkileşimli görsel matematik modeli (konuya göre kesir çubuğu/pastası, sayı doğrusu, birim çember, koordinat düzlemi veya geometrik şekil), yanında sayısal/cebirsel ifade büyük ve net biçimde anlık güncellenir; altta kontrol sürgüleri/+/- butonları.
- Etkileşim: Öğrenci modeli değiştirdikçe matematiksel gösterimin anlık değiştiğini görsün; "Hedefi Oluştur" modunda verilen hedef değeri model üzerinde kurup "✓ Kontrol Et" desin; sonda "🖨️ Çalışma Özetini Yazdır" butonu bulunsun.`
  },
  {
    id: 'mat_problem',
    subjectGroup: 'Matematik',
    matchKeywords: ['matematik', 'geometri'],
    name: '⚖️ Adım Adım Problem & Denklem Atölyesi',
    badge: 'Matematik',
    accentColor: '#d97706',
    summary: 'Görsel problem şeması/terazi, adım adım çözüm kontrolü, 2 kademeli ipucu, sesli okuma ve yazdırılabilir çözüm kartı.',
    features: ['Görsel problem şeması / terazi', '2 kademeli strateji & işlem ipucu', '🖨️ Yazdırılabilir çözüm karnesi'],
    promptBlueprint: `DERS ŞABLONU — ADIM ADIM PROBLEM & DENKLEM ATÖLYESİ (ZENGİN SÜRÜM):
- Görsel Tema: Sıcak ve odaklayıcı matematik stüdyosu (#fffbeb hafif krem/beyaz kartlar, #d97706 amber, #1d4ed8 lacivert vurgular).
- Üst Araç Çubuğu: "🔊 Problemi Dinle" (tr-TR TTS), çözüm ilerleme adımları (1. Anla → 2. Planla → 3. Çöz → 4. Kontrol Et) ve puan göstergesi.
- Düzen: Üstte günlük yaşam problem kartı + problemi somutlaştıran görsel şema/terazi/çizim; ortada basamak basamak ilerleyen etkileşimli çözüm paneli; altta "💡 1. İpucu (Strateji)", "🧮 2. İpucu (İşlem)" ve "✓ Adımı Kontrol Et" butonları.
- Etkileşim: Öğrenci çözüm yolunu adım adım kurarak ilerlesin; yanlış seçimde hangi matematiksel kuralın neden işlemediği görsel olarak açıklansın; bitişte tüm çözümleri özetleyen "🖨️ Çözüm Karnesini Yazdır" butonu yer alsın.`
  },
  {
    id: 'mat_grafik',
    subjectGroup: 'Matematik',
    matchKeywords: ['matematik', 'geometri'],
    name: '📊 Etkileşimli Grafik, Veri & Örüntü Stüdyosu',
    badge: 'Matematik',
    accentColor: '#7c3aed',
    summary: 'Anlık güncellenen SVG/Canvas grafik, canlı veri tablosu & istatistik kartları, yorumlama soruları ve yazdırılabilir rapor.',
    features: ['Canlı SVG/Canvas grafik motoru', 'Anlık özet istatistik kartları', '📈 Yorumlama görevleri & 🖨️ rapor'],
    promptBlueprint: `DERS ŞABLONU — ETKİLEŞİMLİ GRAFİK, VERİ & ÖRÜNTÜ STÜDYOSU (ZENGİN SÜRÜM):
- Görsel Tema: Modern veri analizi panosu (#f5f3ff hafif mor/beyaz zemin, #7c3aed mor, #06b6d4 turkuaz, #ec4899 pembe veri renkleri).
- Üst Araç Çubuğu: "🔊 Yönergeyi Dinle" (tr-TR TTS), grafik/görünüm değiştirme butonları (varsa sütun/çizgi/tablo) ve "Sıfırla" butonu.
- Düzen: Sol tarafta etkileşimli veri tablosu veya parametre sürgüleri, sağ tarafta anlık animasyonla güncellenen etiketli SVG/Canvas grafik + canlı özet kartları (Toplam, Ortalama, En Büyük/En Küçük veya Oran), altta "Grafiği Yorumla" soruları.
- Etkileşim: Öğrenci verileri değiştirip grafiğin tepkisini keşfetsin, ardından grafikten çıkarım yapma sorularını yanıtlayıp "🖨️ Veri Raporunu Yazdır" butonuyla özet alabilsin.`
  }
];

export function getTemplateById(id) {
  return SUBJECT_TEMPLATES.find((t) => t.id === id) || null;
}

export function getMatchingTemplatesForSubject(subjectName = '') {
  const lower = String(subjectName).toLowerCase();
  if (!lower) return [];
  return SUBJECT_TEMPLATES.filter((t) => t.matchKeywords.some((kw) => lower.includes(kw)));
}
