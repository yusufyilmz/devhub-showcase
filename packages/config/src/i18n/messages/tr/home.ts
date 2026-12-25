import type { HomeMessages } from "../en/home";

export const homeTr: HomeMessages = {
  homeCapabilitiesSection: {
    ariaLabel: "Neleri ekleyebilirsin",
    experience: "Deneyimin",
    eyebrow: "BURASI ŞUNLAR İÇİN",
    nextChapter: "Bir sonraki bölümün",
    personality: "Kişiliğin",
    projects: "Projelerin",
  },
  homeCTASection: {
    description: "Bir başlangıç noktası seç ya da tamamen sana özgü bir şey oluştur.",
    eyebrow: "SENİN OLSUN",
    note: "Bir başlıkla başla. Hazır olduğunda yayınla.",
    title1: "Sıradaki web siten",
    title2: "burada başlıyor",
  },
  homeFAQSection: {
    eyebrow: "BİLMEN GEREKENLER",
    items: [
      {
        answer:
          "Web siteni oluştur'u seç ve ilk sayfana bir başlık ver. Özel bir taslak düzenleyicide açılır. Boş ya da bir şablonla başla, bölümler ekle, önizle ve hazır olduğunda yayınla. Portfolyo mu hazırlıyorsun? CV'nden de başlayabilirsin.",
        question: "İlk web sitemi nasıl oluştururum?",
      },
      {
        answer:
          "Evet. Job Hunter, kayıtlı pozisyonları, CV eşleşmelerini ve başvuru durumunu özel çalışma alanında tutar. Eşleştirme hizmeti kullanılabilir olduğunda, orijinal iş sitesinde başvurmadan önce incelemek üzere taslaklar hazırlayabilirsin. E-posta yönlendirmesi yapılandırıldığında LinkedIn uyarıları iletilebilir.",
        question: "MyStudio'da iş başvurularımı takip edebilir miyim?",
      },
      {
        answer:
          "Pro, yayımlanmış portfolyo bilgilerini kullanan ziyaretçi sohbetini ve mevcut taslağın için özel bir düzenleme asistanını ekleyebilir. Ziyaretçi sohbetini etkinleştirip etkinleştirmeyeceğine sen karar verirsin. Uygulamadan ve kaydetmeden önce önerilen düzenlemeleri gözden geçir. Özel taslaklar, sahibinin istediği öneriler için OpenAI'a gönderilebilir. Kotalar, başarısız ya da belirsiz istekler dahil denemeleri sayar.",
        question: "Yapay zekâ asistanları ne işe yarar?",
      },
      {
        answer:
          "Pro şu anda bir Stripe deneme alanı önizlemesi. Ödeme, test kartlarıyla yapılır ve gerçek para hareketi olmaz. Güncel test fiyatları ve kotalar Planlar ile abonelik ayarlarında görünür. Normal portfolyon ve CV'n Ücretsiz planda kullanılabilir kalır.",
        question: "Şimdi Pro için ödeme yapabilir miyim?",
      },
      {
        answer:
          "Evet. Giriş yap, stüdyonda CV İçe Aktar'ı aç ve 3 MB'a kadar bir PDF, DOCX ya da metin dosyası yükle. İzninle OpenAI, incelemen için bilgileri çıkarır. Uygulanacakları seç, hataları düzelt ve taslağını kaydet. Kullanılabilirlik hizmet yapılandırmasına bağlıdır; içe aktarmak portfolyonu yayımlamaz.",
        question: "Mevcut CV'mle başlayabilir miyim?",
      },
      {
        answer:
          "Evet. Özel bölüm şablonlarını kaydedebilir ya da bir JSON yapılandırması dışa aktarabilirsin. Uygulamadan önce yerel ya da uyumlu PageForge içe aktarımlarını gözden geçir. Yapılandırma dışa aktarımları varsayılan olarak yazılmış içeriği dışarıda bırakır.",
        question: "Bölümlerimi yeniden kullanabilir miyim?",
      },
      {
        answer:
          "Evet. Bir düzen seç, sonra istediğin zaman düzenleyicide düzeni ve temayı değiştir. Kayıtlı bilgilerin seninle kalır.",
        question: "Düzeni daha sonra değiştirebilir miyim?",
      },
      {
        answer:
          "Dönen örnekler kurgusal kimlikler ve örnek işler kullanır. Herhangi bir örneği açarak düzenini inceleyebilir ve açıkça örnek olarak etiketlenmiş bir CV indirebilirsin.",
        question: "Örnek portfolyolar gerçek insanlara mı ait?",
      },
      {
        answer:
          "Dil ayarları portfolyo ve CV etiketlerini ve tarihleri birbirinden bağımsız değiştirir. İngilizce, İspanyolca ve Türkçe kullanılabilir. Biyografini ve proje açıklamalarını paylaşmak istediğin dilde yaz.",
        question: "Dili değiştirmek yazılarımı çevirir mi?",
      },
      {
        answer:
          "Hayır. Yeni sayfalar ve portfolyolar özel başlar. Hazır olduğunda yayınla ve gerektiğinde herkese açık paylaşımı yeniden kapat.",
        question: "Kaydolur kaydolmaz sitem herkese açık olur mu?",
      },
      {
        answer:
          "Kod gerekmez. İçeriğini bölüm bölüm ekle, bir tema ve renk seç, ardından değişikliklerini kaydet.",
        question: "Herhangi bir kod yazmam gerekiyor mu?",
      },
      {
        answer:
          "Portfolyon ve CV'n aynı kayıtlı bilgileri kullanır. PDF sayfa boyutunu, yazı boyutunu ve dahil edilen bölümleri seç, sonra stüdyonda indir. PDF iletişim ayarları yalnızca PDF'i etkiler; yayımlanan portfolyo bilgileri herkese açıktır.",
        question: "İndirilebilir CV nasıl çalışır?",
      },
      {
        answer:
          "Evet. İçeriğini güncellemek, tasarımı değiştirmek ya da yeni şeyler eklemek için stüdyona giriş yap. Kullanıcı adını da değiştirebilirsin; bu, herkese açık bağlantını değiştirir.",
        question: "Sitemi yayımladıktan sonra güncelleyebilir miyim?",
      },
    ],
    title1: "Kendini",
    title2: "evinde hisset.",
  },
  homeFeaturesSection: {
    description:
      "Portfolyonu oluştur, nasıl paylaşacağını seç ve iş eşleşmelerini ve başvuru taslaklarını özel stüdyonda tut.",
    steps: {
      buildPortfolio: {
        brief: "CV'ni yükle ya da bilgilerini elle ekle.",
        details:
          "Rehberli kurulumda Profil, İş deneyimi, Projeler ve diğer bölümlerden geç. Bölümleri atlayabilir, özel taslağını kaydetmeden önce geri dönebilirsin.",
        heading: ["Hikâyeni bir araya getir"],
        title: "Hikâyeni bir araya getir",
      },
      howItWorks: {
        brief: "Özel çalışma alanını açmak için Google ile giriş yap.",
        details:
          "Zaten sahip olduğun işlerle başla. Taslağını yayımlamadan önce düzenleyebilir ve önizleyebilirsin.",
        heading: ["Stüdyonu aç"],
        title: "Stüdyonu aç",
      },
      jobHunter: {
        brief: "Pozisyonları kaydet ve başvurularını özel Job Hunter çalışma alanında takip et.",
        details:
          "Arama yapılandırıldığında aramaları kaydet ve eşleşmeleri CV'nle karşılaştır. İnceleme için sana özel bir CV ve ön yazı hazırla, ardından başvuruyu işverenin sitesinden yap. E-posta yönlendirmesi yapılandırıldıysa LinkedIn iş uyarılarını da buradan inceleyebilirsin.",
        heading: ["İş bul ve takip et"],
        title: "Job Hunter",
      },
      portfolioCv: {
        brief: "Portfolyonu ve CV'ni aynı kayıtlı bilgilerle bağlı tut.",
        details:
          "Sitene neyin, PDF'ine neyin gireceğini seç. CV biçimleri arasında Klasik, Editoryal, Kompakt ve iki ATS uyumlu düzen var.",
        heading: ["Tek güncelleme. İkisi de hazır."],
        title: "portfolyon ve CV'n",
      },
      portfolioLink: {
        brief:
          "Neler inşa ettiğini, neler öğrendiğini ve nereye gitmek istediğini paylaş. Projelerin ve deneyimin ön planda olsun.",
        details:
          "Her projeye bağlamını ver, deneyimini bir araya getir ve ziyaretçilerin ayrıntıları kendi hızlarında keşfetmesine izin ver.",
        heading: ["Paylaşması", "senin olan bir bağlantı."],
        points: [
          "Kendi paylaşılabilir portfolyo bağlantın",
          "Projeler, deneyim ve arkasındaki hikâye",
          "Yayımlamaya karar verene kadar özel bir taslak",
        ],
        title: "kendi portfolyon",
      },
      portfolioStyle: {
        brief: "Her düzeni bir tema, renk paleti ve açık ya da koyu mod ile eşleştir.",
        details:
          "Sana uygun bir başlangıç noktası bul, sonra ayrıntıları kendine göre düzenle. Görünümünü değiştirsen de içeriğin seninle kalır.",
        heading: ["Biraz daha sen."],
        points: [
          "Portfolyo temaları, renk paletleri ve açık ya da koyu mod",
          "Mühendis, Tasarımcı, Danışman, Minimal, Eğitmen ve İçerik üreticisi düzenleri",
          "Ayrı portfolyo ve CV dil ayarları",
        ],
        title: "portfolyo tarzın",
      },
      sharePortfolio: {
        brief: "Bir kullanıcı adı seç ve hazır olduğunda portfolyonu yayımla.",
        details:
          "Web sitesini ve CV'ni ayrı ayrı önizle. Özel bir taslak kaydet, ardından ne zaman yayımlayacağını ve portfolyona kimin erişebileceğini seç.",
        heading: ["Hazır olduğunda paylaş"],
        title: "Hazır olduğunda paylaş",
      },
      studioPreferences: {
        brief: "Stüdyo görünümünü ayarla ve asistanın nasıl yardımcı olacağını seç.",
        details:
          "Görünüm ve asistan tercihlerini cihazlar arasında senkronize etmek için giriş yap. Stüdyoyu keşfetmek ve denediklerini takip etmek için asistanın özellik rehberini kullan.",
        heading: ["Stüdyoyu senin için çalıştır"],
        title: "Stüdyo tercihleri",
      },
    },
    styleWord: "sen.",
    title1: "Portfolyonu ve CV'ni oluştur.",
    title2: "İş aramanı düzenli tut.",
    yourName: "adın",
    yourPersonalLink: "KİŞİSEL BAĞLANTIN",
  },
  homeFooter: {
    commonQuestions: "Sık sorulan sorular",
    createWebsite: "Siteni oluştur",
    credit: "© {year} MyStudio",
    description: "Sana benzeyen bir şey kur ve hepsini tek yerden yönet.",
    explore: "Keşfet",
    exploreHowItWorks: "Nasıl çalışır",
    explorePortfolioExamples: "Portfolyo örnekleri",
    exploreStudioFeatures: "Stüdyo özellikleri",
    openStudio: "Stüdyoyu aç",
    plans: "Planlar",
    platformTagline: "MyStudio ile kendi siteni oluştur.",
    resources: "Kaynaklar",
    signIn: "Giriş yap",
    sourceOnGitHub: "GitHub'da kaynak kodu",
    studio: "Stüdyo",
    websiteExamples: "Site örnekleri",
  },
  homeHeader: {
    menu: "Menüyü aç",
    myStudio: "Stüdyom",
    navExamples: "Örnekler",
    navFeatures: "Neden MyStudio",
    navHowItWorks: "Nasıl çalışır",
    navigation: "Ana menü",
    navPlans: "Planlar",
    navQuestions: "Sorular",
    signIn: "Giriş yap",
    switchLanguage: "Dili değiştir",
    switchToDark: "Koyu temaya geç",
    switchToLight: "Açık temaya geç",
  },
  homeHeroSection: {
    createPage: "Sayfa oluştur",
    createPortfolio: "Portfolyonu oluştur",
    createWebsite: "Web siteni oluştur",
    description:
      "CV'ni güncel tut, işin ya da mağazan için bir sayfa oluştur ve ihtiyacın olduğunda asistanından yardım al. Hazır olduğunda yayınla.",
    exploreExamples: "Örnekleri keşfet",
    eyebrow: "BİR FİKİRDEN KENDİ WEB SİTENE",
    noCode: "Bir başlıkla başla",
    openStudio: "Stüdyonu aç",
    orbit: {
      label: "Web sitesi önizlemeleri",
      pages: {
        blog: {
          detail: "Çalışmaların ardındaki fikirler.",
          label: "Blog",
          nav: "Yazılar · Arşiv",
          title: "Stüdyodan notlar",
        },
        fitness: {
          detail: "Haftalık aktivite",
          label: "Fitness",
          nav: "Bugün · Egzersizler",
          title: "Antrenman günlüğü",
        },
        portfolio: {
          detail: "Tasarım ve dijital projeler",
          label: "Portfolyo",
          nav: "Projeler · Hakkında",
          title: "Seçili çalışmalar",
        },
        showroom: {
          detail: "Seramik ve aydınlatma",
          label: "Sergi",
          nav: "Koleksiyon · Hakkında",
          title: "Gündelik yaşam için objeler",
        },
      },
    },
    phraseLabels: { pause: "Başlığı duraklat", play: "Başlığı oynat" },
    phrases: ["CV'n.", "Sayfan.", "Asistanın."],
    privateUntilPublish: "Yayınlayana kadar özel",
    seePortfolio: "Gerçek bir portfolyo gör",
    title: "Tek stüdyo.",
  },
  homeLanding: {
    nav: {
      examples: "Örnekler",
      sections: "Bölümler",
      start: "Başla",
      studio: "Stüdyo",
      themes: "Temalar",
    },
    studio: {
      accent: "Farklı anlatım yolları.",
      agenda: ["07:30 · Esneme", "12:30 · Öğle yemeği", "18:00 · Kuvvet"],
      cards: [
        {
          brief: "Boş başla ya da bir şablon seç. Katı bir sayfa yerine bölümlerle kur.",
          details:
            "Bir başlık ver, özel taslak düzenleyicide açılsın. Bölümleri ekle, sırala ve biçimlendir; yayınlamadan önce önizle.",
          id: "pageforge",
          label: "PageForge",
          title: "Sana benzeyen bir site oluştur.",
        },
        {
          brief: "Aynı bilgilerden bir portfolyo ve indirilebilir CV.",
          details:
            "Portfolyo Oluşturucu bir PageForge kullanımıdır. Bir düzen ve CV biçimi seç; tek güncelleme ikisini de hazır tutar.",
          id: "portfolio",
          label: "Portfolyo ve CV",
          title: "İşlerin. Senin hikâyen.",
        },
        {
          brief: "İçeriğine dokunmadan temayı, vurgu rengini ve açık/koyu modu değiştir.",
          details: "Studio, Paper, Graphite ve Bloom temalarını aşağıdaki canlı önizlemede dene.",
          id: "themes",
          label: "Temalar",
          title: "Bir sayfa. Birçok kişilik.",
        },
        {
          brief: "Galeriler, zaman çizelgeleri, menüler, fiyatlar, SSS ve daha fazlası.",
          details: "Her bölümün seçebileceğin düzenleri var. Aşağıda gerçek örneklerle keşfet.",
          id: "sections",
          label: "Bölümler",
          title: "Her bölümü şekillendir.",
        },
        {
          brief: "Antrenmanlar, öğünler ve hatırlatmalar özel bir günlük ajandada.",
          details:
            "MyFitness yalnızca sana özeldir. Telefonuna kur ve gününü hep gözünün önünde tut.",
          id: "fitness",
          label: "MyFitness",
          title: "Rutinine yer aç.",
        },
        {
          brief: "Taslaklar sen yayınlamaya karar verene kadar özel kalır.",
          details:
            "Ziyaretçi gözüyle önizle, hangi sayfaların herkese açık olacağını seç ve hazır olduğunda yayınla.",
          id: "studio",
          label: "Stüdyo",
          title: "Özel tasarla. Güvenle yayınla.",
        },
      ],
      description:
        "Sayfalar, portfolyolar, temalar, bölümler ve günlük rutinin tek bir özel çalışma alanında.",
      draft: "Özel taslak",
      eyebrow: "HER ŞEY TEK STÜDYODA",
      sections: ["Giriş", "Galeri", "Menü", "Fiyatlar", "SSS"],
      title: "Farklı işler.",
      view: "Aç",
    },
    themes: {
      accent: "Senin karakterin.",
      accentLabel: "Vurgu rengi",
      description:
        "Her temada aynı içerik. Temayı ve vurgu rengini değiştir, sonra portfolyo ile CV arasında geçiş yap.",
      eyebrow: "GÖRÜNÜMÜ CANLI DENE",
      note: "Bu yalnızca bir örnektir. Değişiklikler yayımlanan sitene uygulanmaz.",
      previewLabel: "Canlı tema önizlemesi",
      styles: [
        { description: "Koyu lacivert · net ve temiz", id: "studio" },
        { description: "Sıcak editoryal · serif", id: "paper" },
        { description: "Nötr · keskin kenarlar", id: "graphite" },
        { description: "Yumuşak lavanta · eğlenceli", id: "bloom" },
      ],
      stylesHint: "Bir tema seç, vurgu rengini dene ve aynı içeriğin değişimini izle.",
      stylesTitle: "Tema stilleri",
      title: "Senin teman.",
    },
    variants: "Bölüm düzeni",
    websites: {
      accent: "Farklı dünyalar.",
      cards: [
        {
          headline: "Biraz daha kal.",
          id: "restaurant",
          intro: "Mevsim tabakları · Salı–Pazar açık",
          items: [
            {
              meta: "€12",
              name: "Burrata ve incir",
            },
            {
              meta: "€24",
              name: "Odun fırınında çipura",
            },
            {
              meta: "€8",
              name: "Zeytinyağlı kek",
            },
          ],
          label: "Restoran",
          name: "olive kitchen",
          nav: ["Menü", "Hikâye", "Rezervasyon"],
          url: "olivekitchen.site",
        },
        {
          headline: "Fikirler gerçeğe dönüşüyor.",
          id: "portfolio",
          intro: "Ürün tasarımcısı ve frontend mühendisi",
          items: [
            {
              meta: "Ürün tasarımı",
              name: "Atlas",
            },
            {
              meta: "Marka kimliği",
              name: "Orbit",
            },
          ],
          label: "Portfolyo",
          name: "yn.",
          nav: ["İşler", "Hakkımda", "CV"],
          url: "yn.site",
        },
        {
          headline: "Saklamaya değer fikirler.",
          id: "blog",
          intro: "Yavaş çalışmanın pratiği",
          items: [
            {
              meta: "6 dk okuma",
              name: "Sessiz bir atölyeden notlar",
            },
            {
              meta: "4 dk okuma",
              name: "Tek bir okur için tasarlamak",
            },
            {
              meta: "8 dk okuma",
              name: "Küçük sürümlerle bir yıl",
            },
          ],
          label: "Blog",
          name: "fieldnotes.",
          nav: ["Günlük", "Fikirler", "Hakkımda"],
          url: "fieldnotes.site",
        },
        {
          headline: "Az laf, çok sürpriz!",
          id: "shop",
          intro: "Sakin evler için küçük üretim objeler",
          items: [
            {
              meta: "€48",
              name: "Taş vazo",
            },
            {
              meta: "€120",
              name: "Keten lamba",
            },
            {
              meta: "€22",
              name: "Benekli kupa",
            },
          ],
          label: "Mağaza",
          name: "WILD GROVE",
          nav: ["Mağaza", "Objeler", "Sepet (2)"],
          url: "wildgrove.site",
        },
        {
          headline: "Alışılmadık olan kaçınılmaz görünür.",
          id: "services",
          intro: "Görüşme planla",
          items: [
            {
              meta: "4–6 hafta",
              name: "Marka stratejisi",
            },
            {
              meta: "6–8 hafta",
              name: "Kimlik sistemleri",
            },
            {
              meta: "6 bin €'dan",
              name: "Lansman siteleri",
            },
          ],
          label: "Hizmetler",
          name: "studio mellow.",
          nav: ["İşler", "Hizmetler", "İletişim"],
          url: "studiomellow.site",
        },
      ],
      close: "Kapat",
      description:
        "İyi bir site, arkasındaki kişiyi ya da işletmeyi yansıtır. Aynı yapı taşlarıyla hazırlanmış beş farklı yönü keşfet.",
      eyebrow: "KARAKTERİ OLAN SİTELER",
      next: "Sonraki örnek",
      preview: "Önizle",
      previous: "Önceki örnek",
      showSlide: "Örneği göster",
      template: "Şablonu aç",
      title: "Farklı fikirler.",
      view: "Örneği aç",
    },
  },
  homeLibrarySection: {
    cards: {
      cvImport: {
        description:
          "Bir PDF, DOCX ya da metin CV'si yükle. OpenAI, gözden geçirip düzenleyeceğin bilgileri çıkarır. Yalnızca istediğini uygula, sonra hazır olduğunda kaydet.",
        eyebrow: "ELİNDEKİYLE BAŞLA",
        note: "Önce giriş yap. İçe aktarmanın kullanılabilirliği hizmet yapılandırmasına bağlıdır. Hiçbir şey otomatik olarak yayımlanmaz.",
        title: "CV'n, yeni bir başlangıç.",
      },
      templates: {
        description:
          "Bölüm yapılandırmalarını özel şablon olarak kaydet, JSON olarak dışa aktar ya da uyumlu bir PageForge içe aktarımını gözden geçir. Yazılmış içeriği yalnızca istersen dahil et.",
        eyebrow: "FAVORİLERİNİ SAKLA",
        points: [
          "Özel şablon kütüphanesi",
          "Bölümleri değiştirmeden ya da eklemeden önce gözden geçir",
          "Kimliğini ve paylaşım ayarlarını koru",
        ],
        title: "Yeniden kullanabileceğin bir başlangıç noktası.",
      },
    },
    description:
      "{count} bölüm türünden seç. Galeriler, zaman çizelgeleri, hizmetler, SSS, video ve daha fazlasını karıştır. Sıralarını değiştir, düzenlerini seç ya da kendi bölümünü ekle.",
    eyebrow: "KENDİN İSTEDİĞİN GİBİ KUR",
    picker: {
      empty: "Aramanızla eşleşen örnek yok.",
      filter: "Bölüm örneklerini filtrele",
      note: "İçerikler örnektir. Bölümler portföylerde de aynı şekilde gösterilir.",
      previewLabel: "{title} bölüm örneği",
      previewTitle: "CANLI BÖLÜM ÖNİZLEMESİ",
      results: "Bölüm örnekleri",
    },
    sectionTypes: "bölüm türü",
    sectionTypesNote: "Hikâyenin her parçası için bir yer.",
    sectionTypesSteps: "SEÇ · DÜZENLE · KENDİNE GÖRE YAP",
    title1: "Hikâyen.",
    title2: "Anlatmanın daha fazla yolu.",
  },
  homeOptionsSection: {
    cvDescription:
      "Kayıtlı bilgilerin bir PDF'e dönüşür. Biçimi, sayfa boyutunu, yazı boyutunu ve bölümleri seç.",
    cvTitle: "Hikâyene uyan bir CV.",
    description:
      "İşin için bir düzen seç, sonra ayrıntıları kendine göre düzenle. Seçimlerini istediğin zaman düzenleyicide değiştirebilirsin.",
    eyebrow: "İŞİN, SENİN TARZINDA",
    languageBadge: "EN / ES / TR",
    languageDescription:
      "Portfolyo ve CV dillerini ayrı ayrı ayarla: İngilizce, İspanyolca ya da Türkçe. Etiketler ve tarihler seçimini izler. Yazdığın içerik, yazdığın dilde kalır.",
    languageTitle: "Kitlenle kendi dilinde konuş.",
    paletteColors: "Palet renkleri",
    themeDescription:
      "Hazır bir temayla başla, sonra bir palet rengi seç ve açık ile koyu mod arasında geçiş yap.",
    themeTitle: "Temanın. Karakterin.",
    title1: "Tek hikâye.",
    title2: "Pek çok olasılık.",
  },
  homePage: {
    skipToContent: "İçeriğe geç",
  },
  homePricingSection: {
    buttons: {
      explore: "Stüdyonu keşfet →",
      signInToTry: "Pro'yu denemek için giriş yap",
      startCv: "CV'nle başla",
      trySandbox: "Pro deneme alanını dene",
    },
    description:
      "Bir portfolyo web sitesini ve bir CV'yi birlikte oluştur. Pro, sen ve ziyaretçilerin için isteğe bağlı yardım ekler.",
    disclaimer:
      "Pro şu anda bir test ortamı. Test kartlarını kullan; gerçek ödeme etkin değil. Kotalar, başarısız ya da belirsiz istekler dahil ayrılmış denemeleri sayar. Yapay zekâ hata yapabilir: kaydetmeden önce düzenlemeleri gözden geçir. Herkese açık sohbeti etkinleştirip etkinleştirmeyeceğine sen karar verirsin.",
    eyebrow: "STÜDYON, SENİN SEÇİMİN",
    free: {
      description: "İşin için bir ev.",
      eyebrow: "ÜCRETSİZ ÖNİZLEME",
      points: [
        "Portfolyo web sitesi ve indirilebilir CV",
        "Tüm düzenler, ayrıca tema ve dil ayarları",
        "Bölüm kütüphanesi, özel bölümler ve yeniden kullanılabilir şablonlar",
        "Özel taslaklar ve açık yayımlama",
        "Çıkarma hizmeti kullanılabilir olduğunda CV içe aktarma",
      ],
      title: "Ücretsiz",
    },
    pro: {
      eyebrow: "DENEME ALANI ÖNİZLEMESİ",
      points: [
        "Ücretsizdeki her şey",
        "Yayımlanmış işlerine dayanan isteğe bağlı ziyaretçi sohbeti",
        "İnceleme ve taslağa uygulama ile özel yapay zekâ düzenleme önerileri",
        "Hesap başına bir atanmış portfolyo",
        "Kullanım takibi ve abonelik yönetimi",
      ],
      title: "Pro",
    },
    title1: "Ücretsiz başla.",
    title2: "İhtiyacın olduğunda yapay zekâ ekle.",
  },
};
