export const TEMPLATE_DEMOS = {
  eba_classic: {
    meta: {
      title: 'Güneş, Dünya ve Ay’ın Hareketleri (Canlı Şablon Örneği)',
      levelLabel: 'Temel Eğitim',
      grade: '5. Sınıf',
      subject: 'Fen Bilimleri Dersi',
      topic: '1. Ünite: Gökyüzündeki Komşularımız',
      outcome: 'FB.5.1.2.1. Güneş, Dünya ve Ay’ın birbirine göre hareketlerini model üzerinde açıklayabilme'
    },
    data: {
      title: 'Güneş, Dünya ve Ay’ın Hareketleri',
      subtitle: 'Akıllı Tahta Klasik (7/5 Sol Sahne · Sağ Kontrol) canlı şablon örneği',
      stages: [
        {
          id: 's1',
          stepLabel: 'Keşfet',
          title: 'Gökyüzündeki Üçlü Sistemi Tanı',
          instruction: 'Sağdaki her gök cismine tıklayarak temel özelliğini ve hareket yönünü incele.',
          sceneCaption: 'Dünya kendi ekseni etrafında dönerken Güneş etrafında dolanır; Ay ise Dünya’nın uydusudur.',
          hint: 'Üç kartın tamamına tıkladığında ilk etap tamamlanır ve puan kazanırsın.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <defs>
              <linearGradient id='sky1' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#0f172a'/><stop offset='100%' stop-color='#1e293b'/></linearGradient>
              <radialGradient id='sun1' cx='50%' cy='50%' r='50%'><stop offset='0%' stop-color='#fef08a'/><stop offset='65%' stop-color='#f59e0b'/><stop offset='100%' stop-color='#ea580c'/></radialGradient>
            </defs>
            <rect width='680' height='420' rx='18' fill='url(#sky1)'/>
            <circle cx='90' cy='60' r='2' fill='#fff'/><circle cx='580' cy='80' r='2.5' fill='#fff'/><circle cx='520' cy='340' r='2' fill='#fff'/><circle cx='140' cy='350' r='2' fill='#fff'/>
            <ellipse cx='340' cy='210' rx='220' ry='125' fill='none' stroke='#60a5fa' stroke-width='2.5' stroke-dasharray='8 6'/>
            <circle cx='340' cy='210' r='58' fill='url(#sun1)'/>
            <text x='340' y='292' text-anchor='middle' fill='#fde047' font-size='16' font-weight='800' font-family='system-ui'>GÜNEŞ (Isı ve Işık Kaynağı)</text>
            <circle cx='545' cy='180' r='26' fill='#2563eb' stroke='#93c5fd' stroke-width='3'/>
            <path d='M534 172 Q546 164 556 176 Q548 188 536 184 Z' fill='#22c55e'/>
            <text x='545' y='224' text-anchor='middle' fill='#bfdbfe' font-size='14' font-weight='700' font-family='system-ui'>DÜNYA</text>
            <circle cx='545' cy='180' r='48' fill='none' stroke='#cbd5e1' stroke-width='1.5' stroke-dasharray='4 4'/>
            <circle cx='585' cy='150' r='10' fill='#e2e8f0' stroke='#94a3b8' stroke-width='2'/>
            <text x='614' y='142' text-anchor='middle' fill='#e2e8f0' font-size='13' font-weight='700' font-family='system-ui'>AY</text>
            <rect x='24' y='22' width='250' height='32' rx='16' fill='#3b5bdb' fill-opacity='0.35' stroke='#60a5fa'/>
            <text x='149' y='43' text-anchor='middle' fill='#e0e7ff' font-size='13' font-weight='700' font-family='system-ui'>Hareket Yönü: Saat Yönünün Tersi ↺</text>
          </svg>`,
          interactionType: 'explore',
          data: {
            cards: [
              { id: 'c1', label: '☀️ Güneş', detail: 'Kendi ekseni etrafında saat yönünün tersine döner; sistemimizin ısı ve ışık kaynağıdır.' },
              { id: 'c2', label: '🌍 Dünya', detail: 'Kendi ekseni etrafında 24 saatte döner (gece-gündüz), Güneş etrafında 365 gün 6 saatte dolanır.' },
              { id: 'c3', label: '🌙 Ay', detail: 'Dünya’nın doğal uydusudur; hem kendi ekseninde döner hem de Dünya etrafında yaklaşık 27,3 günde dolanır.' }
            ]
          }
        },
        {
          id: 's2',
          stepLabel: 'Sınıfla',
          title: 'Dönme mi, Dolanma mı?',
          instruction: 'Verilen olayları Dünya’nın kendi ekseninde dönmesi veya Güneş etrafında dolanmasıyla eşleştir.',
          sceneCaption: 'Dönme hareketi 1 gün sürer; dolanma hareketi ise 1 yıl sürer.',
          hint: 'Gece-gündüz günlük bir olaydır; mevsimler ise yıl içinde değişir.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='18' fill='#eef2ff'/>
            <rect x='36' y='46' width='284' height='328' rx='18' fill='#ffffff' stroke='#3b5bdb' stroke-width='3'/>
            <circle cx='178' cy='158' r='54' fill='#dbeafe' stroke='#2563eb' stroke-width='3'/>
            <path d='M178 90 L178 226' stroke='#dc2626' stroke-width='3' stroke-dasharray='6 4'/>
            <text x='178' y='262' text-anchor='middle' fill='#1e3a8a' font-size='20' font-weight='800' font-family='system-ui'>DÖNME HAREKETİ</text>
            <text x='178' y='292' text-anchor='middle' fill='#475569' font-size='14' font-family='system-ui'>24 Saat · Gece &amp; Gündüz</text>
            <rect x='360' y='46' width='284' height='328' rx='18' fill='#ffffff' stroke='#dfa800' stroke-width='3'/>
            <ellipse cx='502' cy='158' rx='92' ry='54' fill='none' stroke='#f59e0b' stroke-width='3' stroke-dasharray='6 5'/>
            <circle cx='502' cy='158' r='26' fill='#f59e0b'/>
            <circle cx='594' cy='158' r='14' fill='#2563eb'/>
            <text x='502' y='262' text-anchor='middle' fill='#92400e' font-size='20' font-weight='800' font-family='system-ui'>DOLANMA HAREKETİ</text>
            <text x='502' y='292' text-anchor='middle' fill='#475569' font-size='14' font-family='system-ui'>365 Gün 6 Saat · 1 Yıl</text>
          </svg>`,
          interactionType: 'classify',
          data: {
            categories: [
              { id: 'donme', name: '🔄 Dönme (24 Saat)' },
              { id: 'dolanma', name: '🛰️ Dolanma (1 Yıl)' }
            ],
            items: [
              { id: 'i1', text: 'Gece ve gündüzün oluşması', categoryId: 'donme', reason: 'Dünya kendi ekseni etrafında döndüğü için bir yüzü aydınlanır, diğer yüzü karanlıkta kalır.' },
              { id: 'i2', text: 'Mevsimlerin art arda yaşanması', categoryId: 'dolanma', reason: 'Dünya’nın Güneş etrafında dolanması ve eksen eğikliği mevsimleri oluşturur.' },
              { id: 'i3', text: 'Gün içinde gölge boyunun değişmesi', categoryId: 'donme', reason: 'Güneş ışınlarının gün içindeki geliş açısı dönme hareketiyle değişir.' },
              { id: 'i4', text: '1 yılın (365 gün 6 saat) tamamlanması', categoryId: 'dolanma', reason: 'Bir tam dolanma süresi bir yılı oluşturur.' }
            ]
          }
        },
        {
          id: 's3',
          stepLabel: 'Test',
          title: 'Bilgini Kontrol Et',
          instruction: 'Güneş, Dünya ve Ay’ın hareket yönüyle ilgili doğru ifadeyi seç.',
          sceneCaption: 'Üç gök cisminin ortak hareket yönünü hatırla.',
          hint: 'Saat ibrelerinin dönüş yönünün tam tersini düşün.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='18' fill='#f8fafc'/>
            <circle cx='340' cy='210' r='130' fill='#eef2ff' stroke='#3b5bdb' stroke-width='4' stroke-dasharray='10 8'/>
            <text x='340' y='198' text-anchor='middle' fill='#1e3a8a' font-size='54' font-weight='900' font-family='system-ui'>↺</text>
            <text x='340' y='246' text-anchor='middle' fill='#3b5bdb' font-size='20' font-weight='800' font-family='system-ui'>BATIDAN DOĞUYA</text>
            <text x='340' y='382' text-anchor='middle' fill='#475569' font-size='15' font-weight='700' font-family='system-ui'>Soru: Bu yön hangisidir?</text>
          </svg>`,
          interactionType: 'quiz',
          data: {
            question: 'Güneş, Dünya ve Ay’ın kendi eksenleri etrafındaki dönme yönü aşağıdakilerden hangisidir?',
            options: [
              'Saat yönünün tersine (batıdan doğuya)',
              'Saat yönünde (doğudan batıya)',
              'Yalnızca Dünya saat yönünün tersine döner',
              'Üçü de sabit durur, dönmez'
            ],
            correctIndex: 0,
            explanation: 'Güneş, Dünya ve Ay’ın tamamı kendi eksenleri etrafında saat yönünün tersine (batıdan doğuya) döner.'
          }
        }
      ]
    }
  },

  cyber_lab: {
    meta: {
      title: 'Bilgisayar Sistemi: Donanım ve Yazılım (Canlı Şablon Örneği)',
      levelLabel: 'Temel Eğitim',
      grade: '5. Sınıf',
      subject: 'Bilişim Teknolojileri ve Yazılım Dersi',
      topic: '1. Tema: Bilişim Teknolojilerinin Hayatımızdaki Yeri',
      outcome: 'BTY.5.1.1. Günlük yaşamda kullanılan bilişim teknolojilerini sınıflandırabilme'
    },
    data: {
      title: 'Bilgisayar Sistemi: Donanım & Yazılım',
      subtitle: 'Teknoloji & Siber Atölye (Üst Sinematik Sahne · Alt 2 Sütun Konsol) canlı şablon örneği',
      stages: [
        {
          id: 'c1',
          stepLabel: 'Sistem Kur',
          title: 'Veri Akış Hattını Keşfet',
          instruction: 'Giriş, İşlem ve Çıkış modüllerine tıklayarak bilgisayarın çalışma mantığını incele.',
          sceneCaption: 'Bilgisayar sistemi: Giriş → İşlem (CPU) → Çıkış döngüsüyle çalışır.',
          hint: 'Alt konsoldaki tüm modülleri incele.',
          svgScene: `<svg viewBox='0 0 680 260' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='260' rx='14' fill='#0f172a'/>
            <path d='M165 130 L265 130 M415 130 L515 130' stroke='#06b6d4' stroke-width='4' stroke-dasharray='8 6'/>
            <rect x='35' y='72' width='130' height='116' rx='14' fill='#131c31' stroke='#06b6d4' stroke-width='2.5'/>
            <text x='100' y='122' text-anchor='middle' fill='#67e8f9' font-size='18' font-weight='800' font-family='monospace'>GİRİŞ</text>
            <text x='100' y='148' text-anchor='middle' fill='#94a3b8' font-size='12' font-family='system-ui'>Klavye · Fare · Mikrofon</text>
            <rect x='265' y='62' width='150' height='136' rx='16' fill='#131c31' stroke='#8b5cf6' stroke-width='3'/>
            <text x='340' y='122' text-anchor='middle' fill='#c4b5fd' font-size='20' font-weight='900' font-family='monospace'>CPU / İŞLEM</text>
            <text x='340' y='148' text-anchor='middle' fill='#94a3b8' font-size='12' font-family='system-ui'>Veriyi İşler ve Yönetir</text>
            <rect x='515' y='72' width='130' height='116' rx='14' fill='#131c31' stroke='#10b981' stroke-width='2.5'/>
            <text x='580' y='122' text-anchor='middle' fill='#6ee7b7' font-size='18' font-weight='800' font-family='monospace'>ÇIKIŞ</text>
            <text x='580' y='148' text-anchor='middle' fill='#94a3b8' font-size='12' font-family='system-ui'>Ekran · Hoparlör · Yazıcı</text>
          </svg>`,
          interactionType: 'explore',
          data: {
            cards: [
              { id: 'm1', label: '⌨️ Giriş Birimleri', detail: 'Dış dünyadan veriyi bilgisayara aktarır (klavye, fare, mikrofon, kamera).' },
              { id: 'm2', label: '🧠 İşlemci (CPU)', detail: 'Gelen verileri yazılım komutlarına göre işleyen bilgisayarın beynidir.' },
              { id: 'm3', label: '🖥️ Çıkış Birimleri', detail: 'İşlenmiş veriyi kullanıcıya sunar (monitör, hoparlör, yazıcı).' }
            ]
          }
        },
        {
          id: 'c2',
          stepLabel: 'Sınıfla',
          title: 'Donanım mı, Yazılım mı?',
          instruction: 'Verilen teknoloji öğelerini fiziksel parça (Donanım) veya program (Yazılım) olarak ayır.',
          sceneCaption: 'Elle tutulabilen parçalar donanım, programlar ise yazılımdır.',
          hint: 'İşletim sistemi ve tarayıcılar yazılımdır; fiziksel cihazlar donanımdır.',
          svgScene: `<svg viewBox='0 0 680 260' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='260' rx='14' fill='#0f172a'/>
            <rect x='48' y='44' width='260' height='172' rx='14' fill='#131c31' stroke='#06b6d4' stroke-width='2.5'/>
            <text x='178' y='118' text-anchor='middle' fill='#67e8f9' font-size='22' font-weight='800' font-family='monospace'>DONANIM</text>
            <text x='178' y='148' text-anchor='middle' fill='#94a3b8' font-size='13' font-family='system-ui'>Fiziksel, dokunulabilir bileşenler</text>
            <rect x='372' y='44' width='260' height='172' rx='14' fill='#131c31' stroke='#10b981' stroke-width='2.5'/>
            <text x='502' y='118' text-anchor='middle' fill='#6ee7b7' font-size='22' font-weight='800' font-family='monospace'>YAZILIM</text>
            <text x='502' y='148' text-anchor='middle' fill='#94a3b8' font-size='13' font-family='system-ui'>Kodlar, uygulamalar, işletim sistemleri</text>
          </svg>`,
          interactionType: 'classify',
          data: {
            categories: [
              { id: 'hw', name: '🖥️ Donanım' },
              { id: 'sw', name: '💿 Yazılım' }
            ],
            items: [
              { id: 'x1', text: 'Pardus İşletim Sistemi', categoryId: 'sw', reason: 'İşletim sistemi donanımı yöneten temel yazılımdır.' },
              { id: 'x2', text: 'USB Bellek', categoryId: 'hw', reason: 'USB bellek fiziksel bir depolama donanımıdır.' },
              { id: 'x3', text: 'Web Tarayıcısı', categoryId: 'sw', reason: 'İnternet sayfalarını açan bir uygulama yazılımıdır.' },
              { id: 'x4', text: 'Mikrofon', categoryId: 'hw', reason: 'Sesi bilgisayara aktaran fiziksel giriş donanımıdır.' }
            ]
          }
        },
        {
          id: 'c3',
          stepLabel: 'Sırala',
          title: 'Veri İşleme Adımlarını Sırala',
          instruction: 'Bir fotoğrafı düzenleyip kaydetme sürecini doğru sıraya koy.',
          sceneCaption: 'Doğru algoritmik sıra her bilişim sisteminin temelidir.',
          hint: 'Önce veri girilir, sonra işlenir, ardından çıktı alınır veya depolanır.',
          svgScene: `<svg viewBox='0 0 680 260' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='260' rx='14' fill='#0f172a'/>
            <text x='340' y='110' text-anchor='middle' fill='#67e8f9' font-size='24' font-weight='900' font-family='monospace'>1 → 2 → 3 → 4</text>
            <text x='340' y='152' text-anchor='middle' fill='#cbd5e1' font-size='15' font-family='system-ui'>Veri Akışı ve Algoritmik Sıralama Testi</text>
          </svg>`,
          interactionType: 'order',
          data: {
            steps: [
              { id: 'o1', text: 'Kamera ile fotoğrafı çek (Giriş)' },
              { id: 'o2', text: 'Düzenleme programında renkleri iyileştir (İşlem)' },
              { id: 'o3', text: 'Ekranda önizlemeyi kontrol et (Çıkış)' },
              { id: 'o4', text: 'Dosyayı diske kaydet (Depolama)' }
            ],
            explanation: 'Bilgisayar sistemleri veriyi alır (giriş), işler, kullanıcıya gösterir (çıkış) ve saklar (depolama).'
          }
        }
      ]
    }
  },

  science_nature: {
    meta: {
      title: 'Maddenin Hâlleri ve Hâl Değişimi (Canlı Şablon Örneği)',
      levelLabel: 'Temel Eğitim',
      grade: '4. Sınıf',
      subject: 'Fen Bilimleri Dersi',
      topic: '4. Ünite: Maddenin Özellikleri',
      outcome: 'F.4.4.3.1. Maddelerin katı, sıvı ve gaz hâllerinin temel özelliklerini karşılaştırır.'
    },
    data: {
      title: 'Maddenin Hâlleri Laboratuvarı',
      subtitle: 'Bilim & Doğa Laboratuvarı (Sol 5/12 Deney Paneli · Sağ 7/12 Sahne) canlı şablon örneği',
      stages: [
        {
          id: 'f1',
          stepLabel: 'Keşfet',
          title: 'Katı, Sıvı ve Gaz Tanecikleri',
          instruction: 'Sol panelden maddenin üç hâlini seçerek özelliklerini gözlemle.',
          sceneCaption: 'Sıcaklık arttıkça madde katıdan sıvıya, sıvıdan gaza geçer.',
          hint: 'Üç hâl kartına da tıklayarak laboratuvar gözlemini tamamla.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='18' fill='#f0fdf4'/>
            <rect x='30' y='70' width='186' height='270' rx='16' fill='#ffffff' stroke='#059669' stroke-width='3'/>
            <rect x='74' y='136' width='98' height='98' rx='10' fill='#059669'/>
            <text x='123' y='282' text-anchor='middle' fill='#064e3b' font-size='20' font-weight='800' font-family='system-ui'>KATI</text>
            <text x='123' y='308' text-anchor='middle' fill='#3f6e5c' font-size='13' font-family='system-ui'>Belirli şekli vardır</text>
            <rect x='247' y='70' width='186' height='270' rx='16' fill='#ffffff' stroke='#0284c7' stroke-width='3'/>
            <path d='M290 140 L290 226 Q290 236 300 236 L380 236 Q390 236 390 226 L390 140' fill='#e0f2fe' stroke='#0284c7' stroke-width='3'/>
            <rect x='294' y='176' width='92' height='56' rx='6' fill='#38bdf8'/>
            <text x='340' y='282' text-anchor='middle' fill='#0c4a6e' font-size='20' font-weight='800' font-family='system-ui'>SIVI</text>
            <text x='340' y='308' text-anchor='middle' fill='#075985' font-size='13' font-family='system-ui'>Akışkandır, kabın şeklini alır</text>
            <rect x='464' y='70' width='186' height='270' rx='16' fill='#ffffff' stroke='#f59e0b' stroke-width='3'/>
            <circle cx='530' cy='150' r='14' fill='#fde68a' stroke='#f59e0b' stroke-width='2'/>
            <circle cx='582' cy='182' r='18' fill='#fde68a' stroke='#f59e0b' stroke-width='2'/>
            <circle cx='546' cy='214' r='12' fill='#fde68a' stroke='#f59e0b' stroke-width='2'/>
            <text x='557' y='282' text-anchor='middle' fill='#92400e' font-size='20' font-weight='800' font-family='system-ui'>GAZ</text>
            <text x='557' y='308' text-anchor='middle' fill='#b45309' font-size='13' font-family='system-ui'>Bulunduğu ortama yayılır</text>
          </svg>`,
          interactionType: 'explore',
          data: {
            cards: [
              { id: 'h1', label: '🧊 Katı Hâl', detail: 'Belirli bir şekli ve hacmi vardır. Dışarıdan etki olmadıkça şeklini korur (buz, taş, masa).' },
              { id: 'h2', label: '💧 Sıvı Hâl', detail: 'Akışkandır ve konulduğu kabın şeklini alır (su, süt, zeytinyağı).' },
              { id: 'h3', label: '💨 Gaz Hâl', detail: 'Belirli şekli yoktur, bulunduğu ortama hızla yayılır (su buharı, hava).' }
            ]
          }
        },
        {
          id: 'f2',
          stepLabel: 'Sınıfla',
          title: 'Maddeleri Hâllerine Göre Ayır',
          instruction: 'Günlük yaşamdan verilen maddeleri doğru hâl grubuna yerleştir.',
          sceneCaption: 'Maddeleri gözlemleyerek katı, sıvı ve gaz gruplarına ayırıyoruz.',
          hint: 'Akışkan olanlar sıvı, havaya yayılanlar gazdır.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='18' fill='#ecfdf5'/>
            <circle cx='340' cy='210' r='136' fill='#ffffff' stroke='#059669' stroke-width='4'/>
            <text x='340' y='192' text-anchor='middle' fill='#059669' font-size='44'>🔬</text>
            <text x='340' y='240' text-anchor='middle' fill='#064e3b' font-size='22' font-weight='800' font-family='system-ui'>DENEY SINIFLANDIRMASI</text>
            <text x='340' y='270' text-anchor='middle' fill='#3f6e5c' font-size='14' font-family='system-ui'>Sol panelden maddeyi seç, doğru gruba koy</text>
          </svg>`,
          interactionType: 'classify',
          data: {
            categories: [
              { id: 'kati', name: '🧊 Katı' },
              { id: 'sivi', name: '💧 Sıvı' },
              { id: 'gaz', name: '💨 Gaz' }
            ],
            items: [
              { id: 'm1', text: 'Demir kaşık', categoryId: 'kati', reason: 'Belirli şeklini koruduğu için katıdır.' },
              { id: 'm2', text: 'Meyve suyu', categoryId: 'sivi', reason: 'Akışkandır ve bardağın şeklini alır.' },
              { id: 'm3', text: 'Çaydanlıktan çıkan buhar', categoryId: 'gaz', reason: 'Su buharı gaz hâldedir ve ortama yayılır.' }
            ]
          }
        },
        {
          id: 'f3',
          stepLabel: 'Çıkarım',
          title: 'Laboratuvar Değerlendirmesi',
          instruction: 'Isı alan buzun erimesiyle ilgili doğru çıkarımı seç.',
          sceneCaption: 'Buz ısı aldığında eriyerek sıvı hâle geçer.',
          hint: 'Erime olayında madde dışarıdan ısı alır.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='18' fill='#f0f9ff'/>
            <rect x='110' y='140' width='120' height='120' rx='16' fill='#bae6fd' stroke='#0284c7' stroke-width='3'/>
            <text x='170' y='208' text-anchor='middle' fill='#0c4a6e' font-size='22' font-weight='800' font-family='system-ui'>BUZ</text>
            <text x='340' y='196' text-anchor='middle' fill='#ea580c' font-size='20' font-weight='800' font-family='system-ui'>+ ISI ➔</text>
            <ellipse cx='510' cy='210' rx='80' ry='48' fill='#38bdf8' stroke='#0284c7' stroke-width='3'/>
            <text x='510' y='218' text-anchor='middle' fill='#ffffff' font-size='22' font-weight='800' font-family='system-ui'>SU</text>
          </svg>`,
          interactionType: 'quiz',
          data: {
            question: 'Sıcak bir odada masaya konulan buz küpünün bir süre sonra suya dönüşmesi hangi olaydır?',
            options: ['Erime (ısı alarak katıdan sıvıya geçiş)', 'Donma (ısı vererek sıvıdan katıya geçiş)', 'Yoğuşma', 'Buharlaşma'],
            correctIndex: 0,
            explanation: 'Katı hâldeki buz çevresinden ısı alarak sıvı hâle geçer; bu olaya erime denir.'
          }
        }
      ]
    }
  },

  warm_story: {
    meta: {
      title: 'Empati ve Sağlıklı İletişim (Canlı Şablon Örneği)',
      levelLabel: 'Temel Eğitim',
      grade: '7. Sınıf',
      subject: 'Sosyal Bilgiler Dersi',
      topic: '1. Ünite: Birey ve Toplum',
      outcome: 'SB.7.1.1. İletişimi etkileyen tutum ve davranışları analiz ederek kendi iletişimini değerlendirir.'
    },
    data: {
      title: 'Empati ve Sağlıklı İletişim Defteri',
      subtitle: 'Hikâye & Keşif Defteri (Merkez Sinematik Kart · Kitap Düzeni) canlı şablon örneği',
      stages: [
        {
          id: 'w1',
          stepLabel: 'Bölüm 1',
          title: 'Olumlu İletişimin 3 Anahtarı',
          instruction: 'Sağlıklı iletişim kurmak için aşağıdaki üç ilkeyi incele.',
          sceneCaption: 'Ben dili, empati ve etkin dinleme ilişkileri güçlendirir.',
          hint: 'Tüm kartları inceleyerek sonraki bölüme hazırlan.',
          svgScene: `<svg viewBox='0 0 680 240' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='240' rx='14' fill='#fff7ed'/>
            <circle cx='180' cy='120' r='54' fill='#fed7aa' stroke='#ea580c' stroke-width='3'/>
            <text x='180' y='128' text-anchor='middle' fill='#7c2d12' font-size='18' font-weight='800' font-family='system-ui'>BEN DİLİ</text>
            <circle cx='340' cy='120' r='54' fill='#dcfce7' stroke='#15803d' stroke-width='3'/>
            <text x='340' y='128' text-anchor='middle' fill='#14532d' font-size='18' font-weight='800' font-family='system-ui'>EMPATİ</text>
            <circle cx='500' cy='120' r='54' fill='#fef3c7' stroke='#d97706' stroke-width='3'/>
            <text x='500' y='128' text-anchor='middle' fill='#78350f' font-size='17' font-weight='800' font-family='system-ui'>DİNLEME</text>
          </svg>`,
          interactionType: 'explore',
          data: {
            cards: [
              { id: 'e1', label: '💬 Ben Dili', detail: 'Suçlamadan kendi duygu ve düşüncemizi ifade etmemizi sağlar.' },
              { id: 'e2', label: '🤝 Empati', detail: 'Kendimizi karşımızdaki kişinin yerine koyarak onun duygusunu anlamaktır.' },
              { id: 'e3', label: '👂 Etkin Dinleme', detail: 'Göz teması kurarak ve sözünü kesmeden dikkatle dinlemektir.' }
            ]
          }
        },
        {
          id: 'w2',
          stepLabel: 'Bölüm 2',
          title: 'Senaryo Kararı',
          instruction: 'Arkadaşın grup ödevine geç kaldığında hangi cümle iletişimi güçlendirir?',
          sceneCaption: 'Suçlayıcı "sen dili" yerine yapıcı "ben dili" kullan.',
          hint: 'Kendi duygunu anlatan ve çözüm öneren seçeneği ara.',
          svgScene: `<svg viewBox='0 0 680 240' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='240' rx='14' fill='#fdf6ec'/>
            <rect x='60' y='44' width='560' height='152' rx='18' fill='#ffffff' stroke='#ea580c' stroke-width='2.5'/>
            <text x='340' y='108' text-anchor='middle' fill='#3b1d0a' font-size='20' font-weight='800' font-family='system-ui'>📖 Okul Kütüphanesinde Grup Çalışması</text>
            <text x='340' y='146' text-anchor='middle' fill='#7c5338' font-size='15' font-family='system-ui'>Arkadaşın gecikti ve üzgün görünüyor. Nasıl tepki verirsin?</text>
          </svg>`,
          interactionType: 'quiz',
          data: {
            question: 'En yapıcı "ben dili" tepkisi hangisidir?',
            options: [
              '“Vaktimiz daraldığı için biraz endişelendim, iyi misin? Şimdi nasıl paylaşalım?”',
              '“Sen zaten hep geç kalıyorsun, hiç sorumluluk almıyorsun!”',
              'Hiç konuşmayıp tüm ödevi tek başıma yaparım.'
            ],
            correctIndex: 0,
            explanation: 'Ben dili duyguyu dürüstçe paylaşır, karşındakini suçlamaz ve ortak çözüme davet eder.'
          }
        }
      ]
    }
  },

  math_studio: {
    meta: {
      title: 'Kesir Türleri ve Sayı Doğrusu (Canlı Şablon Örneği)',
      levelLabel: 'Temel Eğitim',
      grade: '4. Sınıf',
      subject: 'İlkokul Matematik Dersi',
      topic: '4. Ünite: Kesirler',
      outcome: 'M.4.1.6.1. Basit, bileşik ve tam sayılı kesirleri tanır ve modellerle gösterir.'
    },
    data: {
      title: 'Kesirler & Analitik Tahta',
      subtitle: 'Matematik & Analitik Stüdyo (Sol Dikey Menü · 6/6 Dengeli Tahta) canlı şablon örneği',
      stages: [
        {
          id: 'm1',
          stepLabel: '1. Model',
          title: 'Kesir Türlerini İncele',
          instruction: 'Sağdaki kesir türlerine tıklayarak pay ve payda ilişkisini keşfet.',
          sceneCaption: 'Basit kesir 1 bütünden küçüktür; bileşik kesir 1 bütüne eşit veya büyüktür.',
          hint: 'Üç kesir türünü de incele.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='16' fill='#ffffff'/>
            <text x='340' y='52' text-anchor='middle' fill='#0f172a' font-size='22' font-weight='900' font-family='system-ui'>KESİR ÇUBUĞU MODELLERİ</text>
            <rect x='70' y='96' width='135' height='54' fill='#2563eb' stroke='#1e3a8a' stroke-width='2'/>
            <rect x='205' y='96' width='135' height='54' fill='#2563eb' stroke='#1e3a8a' stroke-width='2'/>
            <rect x='340' y='96' width='135' height='54' fill='#2563eb' stroke='#1e3a8a' stroke-width='2'/>
            <rect x='475' y='96' width='135' height='54' fill='#e2e8f0' stroke='#1e3a8a' stroke-width='2'/>
            <text x='340' y='182' text-anchor='middle' fill='#2563eb' font-size='18' font-weight='800' font-family='system-ui'>3/4 — Basit Kesir (Pay &lt; Payda)</text>
            <line x1='70' y1='290' x2='610' y2='290' stroke='#475569' stroke-width='4'/>
            <circle cx='70' cy='290' r='7' fill='#0f172a'/><text x='70' y='324' text-anchor='middle' font-size='16' font-weight='800'>0</text>
            <circle cx='340' cy='290' r='7' fill='#0f172a'/><text x='340' y='324' text-anchor='middle' font-size='16' font-weight='800'>1</text>
            <circle cx='610' cy='290' r='7' fill='#0f172a'/><text x='610' y='324' text-anchor='middle' font-size='16' font-weight='800'>2</text>
            <circle cx='272' cy='290' r='10' fill='#f97316'/>
            <text x='272' y='264' text-anchor='middle' fill='#ea580c' font-size='16' font-weight='900'>3/4</text>
          </svg>`,
          interactionType: 'explore',
          data: {
            cards: [
              { id: 'k1', label: '🔵 Basit Kesir (3/4)', detail: 'Payı paydasından küçük olan kesirlerdir; sayı doğrusunda 0 ile 1 arasındadır.' },
              { id: 'k2', label: '🟣 Bileşik Kesir (5/4)', detail: 'Payı paydasına eşit veya paydasından büyük olan kesirlerdir.' },
              { id: 'k3', label: '🟠 Tam Sayılı Kesir (1 tam 1/4)', detail: 'Bir doğal sayı ve bir basit kesirden oluşur.' }
            ]
          }
        },
        {
          id: 'm2',
          stepLabel: '2. Sınıfla',
          title: 'Kesirleri Grupla',
          instruction: 'Verilen kesirleri Basit veya Bileşik olarak sınıflandır.',
          sceneCaption: 'Pay < Payda ise Basit, Pay ≥ Payda ise Bileşik kesirdir.',
          hint: 'Payı paydasına eşit olan kesirler (ör. 4/4) bileşik kesirdir.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='16' fill='#f8fafc'/>
            <rect x='60' y='110' width='250' height='200' rx='18' fill='#eff6ff' stroke='#2563eb' stroke-width='3'/>
            <text x='185' y='204' text-anchor='middle' fill='#1d4ed8' font-size='26' font-weight='900' font-family='system-ui'>Pay &lt; Payda</text>
            <text x='185' y='244' text-anchor='middle' fill='#3b82f6' font-size='16' font-weight='700' font-family='system-ui'>Basit Kesir</text>
            <rect x='370' y='110' width='250' height='200' rx='18' fill='#f3e8ff' stroke='#7c3aed' stroke-width='3'/>
            <text x='495' y='204' text-anchor='middle' fill='#6d28d9' font-size='26' font-weight='900' font-family='system-ui'>Pay ≥ Payda</text>
            <text x='495' y='244' text-anchor='middle' fill='#7c3aed' font-size='16' font-weight='700' font-family='system-ui'>Bileşik Kesir</text>
          </svg>`,
          interactionType: 'classify',
          data: {
            categories: [
              { id: 'basit', name: '🔵 Basit Kesir' },
              { id: 'bilesik', name: '🟣 Bileşik Kesir' }
            ],
            items: [
              { id: 'q1', text: '2 / 5', categoryId: 'basit', reason: '2 < 5 olduğu için basit kesirdir.' },
              { id: 'q2', text: '7 / 4', categoryId: 'bilesik', reason: '7 > 4 olduğu için bileşik kesirdir.' },
              { id: 'q3', text: '6 / 6', categoryId: 'bilesik', reason: 'Payı paydasına eşit kesirler bileşik kesirdir.' }
            ]
          }
        },
        {
          id: 'm3',
          stepLabel: '3. Ölçme',
          title: 'Hızlı Matematik Sorusu',
          instruction: 'Aşağıdaki kesirlerden hangisi 1 bütünden büyüktür?',
          sceneCaption: '1 bütünden büyük kesirlerde pay, paydadan büyüktür.',
          hint: 'Payı paydasından büyük olan seçeneği bul.',
          svgScene: `<svg viewBox='0 0 680 420' xmlns='http://www.w3.org/2000/svg'>
            <rect width='680' height='420' rx='16' fill='#ffffff'/>
            <text x='340' y='196' text-anchor='middle' fill='#7c3aed' font-size='48' font-weight='900' font-family='system-ui'>? &gt; 1</text>
            <text x='340' y='250' text-anchor='middle' fill='#475569' font-size='18' font-weight='700' font-family='system-ui'>Hangi kesir 1 bütünden büyüktür?</text>
          </svg>`,
          interactionType: 'quiz',
          data: {
            question: 'Aşağıdaki kesirlerden hangisi sayı doğrusunda 1’in sağında (1 bütünden büyük) yer alır?',
            options: ['9 / 8', '5 / 8', '8 / 8', '3 / 7'],
            correctIndex: 0,
            explanation: '9/8 kesrinde pay (9) paydadan (8) büyük olduğu için 1 bütünden büyüktür.'
          }
        }
      ]
    }
  }
};
