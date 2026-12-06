export const SEED_CONTENTS = [
  {
    id: 'ornek-4-fen-miknatislar',
    title: 'Mıknatısların Çektiği Maddeler (Örnek)',
    level: 'ilkokul',
    levelLabel: 'İlkokul',
    grade: '4. Sınıf',
    subject: 'Fen Bilimleri',
    outcome: 'F.4.3.2.1. Mıknatısın etki ettiği maddeleri deney yaparak keşfeder.',
    mode: 'template',
    gameType: 'grouping',
    provider: 'sample',
    payload: {
      title: 'Mıknatısların Çektiği Maddeler',
      instructions:
        'Aşağıdaki nesneleri mıknatısın çekip çekmemesine göre doğru gruba yerleştirin. Fare ile sürükleyebilir ya da klavyeden seçip kategori butonuna basabilirsiniz.',
      categories: [
        {
          id: 'ceker',
          name: 'Mıknatıs Çeker',
          description: 'Demir, nikel ve kobalt içeren maddeler'
        },
        {
          id: 'cekmez',
          name: 'Mıknatıs Çekmez',
          description: 'Plastik, cam, tahta, kâğıt ve alüminyum gibi maddeler'
        }
      ],
      items: [
        {
          id: 'i1',
          text: 'Demir çivi',
          categoryId: 'ceker',
          explanation: 'Demir, mıknatıs tarafından güçlü biçimde çekilir.'
        },
        {
          id: 'i2',
          text: 'Tahta kalem',
          categoryId: 'cekmez',
          explanation: 'Tahta, mıknatısın etki etmediği bir maddedir.'
        },
        {
          id: 'i3',
          text: 'Toplu iğne (çelik)',
          categoryId: 'ceker',
          explanation: 'Çelik içinde demir bulunduğu için mıknatıs toplu iğneyi çeker.'
        },
        {
          id: 'i4',
          text: 'Cam bardak',
          categoryId: 'cekmez',
          explanation: 'Cam, mıknatıs tarafından çekilmez.'
        },
        {
          id: 'i5',
          text: 'Plastik cetvel',
          categoryId: 'cekmez',
          explanation: 'Plastik maddeler mıknatıstan etkilenmez.'
        },
        {
          id: 'i6',
          text: 'Nikel anahtar',
          categoryId: 'ceker',
          explanation: 'Nikel, mıknatısın çektiği metallerden biridir.'
        }
      ]
    }
  },
  {
    id: 'ornek-7-sosyal-iletisim',
    title: 'Empati ve Etkili İletişim Macerası (Örnek)',
    level: 'ortaokul',
    levelLabel: 'Ortaokul',
    grade: '7. Sınıf',
    subject: 'Sosyal Bilgiler',
    outcome: 'SB.7.1.1. İletişimi etkileyen tutum ve davranışları analiz ederek kendi iletişimini değerlendirir.',
    mode: 'template',
    gameType: 'story',
    provider: 'sample',
    payload: {
      title: 'Empati ve Etkili İletişim Macerası',
      instructions:
        'Okul projesinde yaşanan iletişim durumlarında en yapıcı adımı seçerek hikâyeyi ilerletin.',
      startNodeId: 'n1',
      nodes: {
        n1: {
          id: 'n1',
          title: 'Proje Toplantısında Gerginlik',
          text: 'Grup arkadaşın Deniz, sunumun kendi bölümünü henüz hazırlamamış. Teslime iki gün kaldı ve diğer arkadaşların endişeli. Deniz ile konuşmaya nasıl başlarsın?',
          isEnding: false,
          choices: [
            {
              text: '“Sen zaten hep son ana bırakıyorsun, bu yüzden düşük not alacağız!” derim.',
              nextNodeId: 'n2',
              isOptimal: false,
              note: 'Sen dili suçlayıcıdır ve karşındaki kişiyi savunmaya geçirir.'
            },
            {
              text: '“Teslim tarihi yaklaştığı için biraz endişeleniyorum. Hazırlarken zorlandığın bir yer var mı, birlikte bakalım mı?” derim.',
              nextNodeId: 'n3',
              isOptimal: true,
              note: 'Harika! Ben dili ve empati kullanarak iş birliğine kapı açtın.'
            }
          ]
        },
        n2: {
          id: 'n2',
          title: 'Savunmaya Geçiş',
          text: 'Deniz kendini suçlanmış hissettiği için susuyor ve “Tamam, gruptan çıkayım o zaman” diyor. İletişimi onarmak için ne yaparsın?',
          isEnding: false,
          choices: [
            {
              text: 'Özür dilerim: “Sert konuştum, amacım seni kırmak değil. Nasıl birlikte çözebiliriz?”',
              nextNodeId: 'n3',
              isOptimal: true,
              note: 'Hatayı fark edip yapıcı dile dönmek sağlıklı iletişim becerisidir.'
            },
            {
              text: 'Konuyu kapatıp kendi başıma tüm sunumu yapmaya karar veririm.',
              nextNodeId: 'n4',
              isOptimal: false,
              note: 'İletişimi kesmek sorunları çözmez, grup iş birliğini zedeler.'
            }
          ]
        },
        n3: {
          id: 'n3',
          title: 'Ortak Çözüm',
          text: 'Deniz, kaynak bulmakta zorlandığını anlatıyor. Birlikte görev paylaşımı yapıyorsunuz ve ertesi gün kısa bir prova planlıyorsunuz. Sunum günü herkes hazır ve özgüvenli!',
          isEnding: true,
          endingType: 'success',
          feedback:
            'Tebrikler! Ben dili, etkin dinleme ve empati sayesinde hem arkadaşlığını korudun hem de projeyi başarıyla tamamladın.',
          choices: []
        },
        n4: {
          id: 'n4',
          title: 'Yarım Kalan İş Birliği',
          text: 'Tüm işi tek başına yetiştirmeye çalışırken çok yoruldun ve grup içi güven zedelendi. İletişimde ben dili ve empati kullanarak bu sonucu değiştirebilirsin.',
          isEnding: true,
          endingType: 'retry',
          feedback:
            'Bu senaryoda iletişim koptu. Yeniden deneyerek ben dili ve yapıcı geri bildirimle farklı bir sonuca ulaşabilirsin.',
          choices: []
        }
      }
    }
  }
];
