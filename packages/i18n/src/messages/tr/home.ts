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
    description: "Hikâyenle başla. Gerisini kendin yap.",
    eyebrow: "İŞİN ZATEN BURADA.",
    note: "Senin portfolyon. Senin hızın.",
    title1: "Ona yaşayacağı bir yer",
    title2: "ver",
  },
  homeFAQSection: {
    eyebrow: "BİLMEN GEREKENLER",
    items: [
      {
        answer:
          "Bir düzen seç, sonra CV'ni içe aktar ya da bilgilerini bölüm bölüm gir. Kurulum akışında web sitenizi ve CV'ni önizle, hazır olduğunda özel bir taslak kaydet.",
        question: "İlk portfolyomu nasıl kurarım?",
      },
      {
        answer:
          "Evet. Job Hunter, kayıtlı pozisyonları, CV eşleşmelerini ve başvuru durumunu özel çalışma alanında tutar. Eşleştirme hizmeti kullanılabilir olduğunda, orijinal iş sitesinde başvurmadan önce incelemek üzere taslaklar hazırlayabilirsin. E-posta yönlendirmesi yapılandırıldığında LinkedIn uyarıları iletilebilir.",
        question: "MyDevStudio'da iş başvurularımı takip edebilir miyim?",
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
          "Hayır. Portfolyon özel olarak başlar. Hazır olduğunda yayımla; istediğin zaman herkese açık paylaşımı yeniden kapatabilirsin.",
        question: "Kaydolur kaydolmaz portfolyom herkese açık olur mu?",
      },
      {
        answer:
          "Kod gerekmez. Bilgilerini, projelerini, deneyimini ve becerilerini düzenleyicide ekle. Renklerini ve temanı seç, sonra değişikliklerini kaydet.",
        question: "Herhangi bir kod yazmam gerekiyor mu?",
      },
      {
        answer:
          "Portfolyon ve CV'n aynı kayıtlı bilgileri kullanır. PDF sayfa boyutunu, yazı boyutunu ve dahil edilen bölümleri seç, sonra stüdyonda indir. PDF iletişim ayarları yalnızca PDF'i etkiler; yayımlanan portfolyo bilgileri herkese açıktır.",
        question: "İndirilebilir CV nasıl çalışır?",
      },
      {
        answer:
          "Evet. Çalışmalarını güncellemek, tasarımı değiştirmek ya da hikâyene eklemeye devam etmek için stüdyona giriş yap. Kullanıcı adını da değiştirebilirsin; bu, herkese açık bağlantını değiştirir.",
        question: "Yayımladıktan sonra güncelleyebilir miyim?",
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
    credit: "© {year} MyDevStudio",
    description: "İşinle birlikte büyüyen bir portfolyo ve CV oluştur.",
    explore: "Keşfet",
    exploreHowItWorks: "Nasıl çalışır",
    explorePortfolioExamples: "Portfolyo örnekleri",
    exploreStudioFeatures: "Stüdyo özellikleri",
    openStudio: "Stüdyoyu aç",
    plans: "Planlar",
    resources: "Kaynaklar",
    signIn: "Giriş yap",
    sourceOnGitHub: "GitHub'da kaynak kodu",
    studio: "Stüdyo",
  },
  homeHeader: {
    myStudio: "Stüdyom",
    navExamples: "Örnekler",
    navFeatures: "Neden MyDevStudio",
    navHowItWorks: "Nasıl çalışır",
    navPlans: "Planlar",
    navQuestions: "Sorular",
    signIn: "Giriş yap",
    switchLanguage: "Dili değiştir",
    switchToDark: "Koyu temaya geç",
    switchToLight: "Açık temaya geç",
  },
  homeHeroSection: {
    createPortfolio: "Portfolyonu oluştur",
    description:
      "Aynı kayıtlı bilgilerden hem portfolyo hem indirilebilir bir CV oluştur. Mevcut CV'nle başla ya da taslağını bölüm bölüm oluştur.",
    eyebrow: "BİRAZ YER. BİRÇOK SEN.",
    noCode: "Kod gerekmez",
    openStudio: "Stüdyonu aç",
    privateUntilPublish: "Yayımlayana kadar özel",
    seePortfolio: "Gerçek bir portfolyo gör",
    titleLine1: "Emeğin.",
    titleLine2: "Hikâyen.",
    titleLine3: "Tek bir yerde.",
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
