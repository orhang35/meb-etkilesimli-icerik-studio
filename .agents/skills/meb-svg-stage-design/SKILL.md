---
name: meb-svg-stage-design
description: MEB Türkiye Yüzyılı Maarif Modeli (TYMM) için 16:9 akıllı tahta uyumlu, çok katmanlı inline SVG eğitim illüstrasyonları ve erişilebilir etkileşimli sahne tasarım standartları.
---

# MEB 16:9 SVG & Etkileşimli Eğitim Sahnesi Tasarım Rehberi

## 1. Çok Katmanlı Eğitsel SVG İllüstrasyon Kuralları
- **Sadece emoji veya tek renkli düz kutular kullanma.** Her sahnede gerçek bir ders kitabı / etkileşimli laboratuvar illüstrasyonu oluştur.
- **Katman mimarisi (arka → ön):**
  1. Yumuşak gradyanlı arka plan (`<linearGradient>` / `<radialGradient>`) + hafif ızgara veya atmosferik doku.
  2. Ana konu nesneleri (ör. donanım bileşenleri, deney düzeneği, kesir/geometri modeli, harita veya karakter) — yuvarlatılmış köşeler (`rx`), belirgin kontur (`stroke`), yumuşak gölge ve vurgu katmanlarıyla.
  3. Okunaklı Türkçe etiketler (`<text font-family='system-ui' font-weight='700'>`) ve yönlendirici oklar (`marker-end` veya temiz `<path>`).
- **Görsel netlik:** Yazılar asla şekillerin dışına taşmamalı; etiketlerin arkasında kontrastlı pil/etiket kutusu bulunmalıdır.

## 2. 16:9 Akıllı Tahta ve Pedagojik Etap Akışı
- Kazanımı tek tip test yerine **artan bilişsel basamaklara** böl:
  1. **Keşfet / Tanı:** Öğrenci kavramı görsel sahne üzerinde inceleyerek fark eder.
  2. **Sınıfla / Eşleştir:** İlişkileri ve ayrımları aktif etkileşimle kurar.
  3. **Sırala / Uygula:** Süreç adımlarını veya günlük yaşam senaryosunu çözer.
  4. **Değerlendir:** Kazanımı ölçen senaryo tabanlı soru + açıklayıcı dönüt.
- **Kalıcı Dönüt İlkesi:** Doğru/yanlış geri bildirimleri yalnızca "Doğru/Yanlış" dememeli; **nedenini** 1 kısa cümleyle öğretmelidir.

## 3. Kapsayıcılık ve Erişilebilirlik (WCAG 2.1 AA)
- Renk tek başına bilgi taşımaz; mutlaka simge (`✓`, `✕`, `💡`) ve net Türkçe metin eşlik eder.
- Tüm etkileşimler klavye (`Tab`, `Enter`, `Space`) ve dokunmatik akıllı tahta ile rahatça kullanılabilir olmalıdır.
