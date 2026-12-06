# MEB TYMM Etkileşimli İçerik Stüdyosu

Türkiye Yüzyılı Maarif Modeli (**MEB TYMM**) öğrenme çıktılarından **etkileşimli, erişilebilir 2B/3B eğitsel oyunlar, simülasyonlar ve animasyonlu anlatımlar** üreten yerel web uygulaması.

## Öne Çıkan Özellikler
- **Canlı MEB TYMM Entegrasyonu (`tymm.meb.gov.tr`):** 4 aşamalı birbirine bağlı açılır menü (**Kademe ve Sınıf → Dersler → Konular / Üniteler → MEB Öğrenme Çıktıları**) + Süreç Bileşenleri ve Anahtar Kavramlar otomatik aktarımı (yerel önbellek destekli).
- **Çoklu Yapay Zeka API Desteği (Ayarlardan Seçilebilir):** Google Gemini, OpenAI, Anthropic Claude ve Özel/Yerel (Ollama / OpenAI uyumlu) + anahtardaki güncel modelleri canlı listeleme ve bağlantı testi.
- **22 Seçenekli Hibrit Etkinlik / Oyun Motoru:**
  - *Erişilebilir Şablonlar:* Eşleştirme, Sınıflandırma, Çoktan Seçmeli/Quiz, Dallanan Senaryo
  - *2B / 3B & Etkileşimli HTML5:* Yerel **Three.js (OrbitControls)** 3B Simülasyon, 3B Model, 3B Animasyonlu Anlatım; yerel **Matter.js / Canvas** 2B Simülasyon & 2B Animasyonlu Anlatım; RPG, Bilgi Yarışması, Hotspot, Kelime Avı, Çengel Bulmaca, Zaman Çizelgesi ve daha fazlası.
- **Ders Bazlı Zengin Şablon Örnekleri:** Bilişim Teknolojileri, Fen Bilimleri ve Matematik için 9 özel görsel/pedagojik tasarım şablonu (yerleşik Türkçe sesli okuma ve yazdırılabilir özet karnesi destekli).
- **Gelişmiş İçerik Kütüphanesi:** Derslere göre açılır-kapanır klasörleme, kalıcı favorileme (⭐), kademe/ders/arama filtreleri, yeniden adlandırma, silme ve tek dosya HTML dışa aktarım.
- **Erişilebilirlik (WCAG 2.1 AA):** Türkçe sesli okuma (TTS), yazı boyutu (`A-`/`A+`), yüksek kontrast modu, disleksi dostu font, tam ekran ve tam klavye desteği.

## Kurulum ve Çalıştırma
```bash
npm install
npm run build
npm start
```
Tarayıcıda `http://localhost:3001` adresini açın.

Geliştirme modu için:
```bash
npm run dev
```
(Frontend `http://localhost:5173`, Backend `http://localhost:3001`)

> **Güvenlik Notu:** API anahtarlarınız yalnızca kendi bilgisayarınızdaki `data/settings.json` dosyasında saklanır ve `.gitignore` ile GitHub'a gönderilmez.
