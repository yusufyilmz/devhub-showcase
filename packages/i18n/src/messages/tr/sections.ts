import type { SectionsMessages } from "../en/sections";

export const sectionsTr: SectionsMessages = {
  portfolioAboutSection: {
    aboutProject: "Proje hakkında",
    conclusion:
      "Birlikte ele alındığında bu teknolojiler, portfolyomu sergilemek ve ziyaretçilerin işlerimi ve becerilerimi etkileşimli olarak keşfetmesini sağlamak için güçlü ve esnek bir altyapı sunar. Özellikle yapay zekâ sohbeti, kişisel bir portfolyoda modern yapay zekâ yeteneklerinin nasıl bütünleştirilebileceğini gösterir.",
    description:
      "Bu DevHub Showcase, hızlı, ölçeklenebilir ve etkileşimli bir kullanıcı deneyimi sunmak için modern web geliştirme teknolojileriyle yapıldı. Bu sayfayı geliştirmek için kullanılan teknoloji yığınını ve yöntemleri aşağıda özetledim:",
    technologies: [
      {
        details:
          "Sunucu tarafı işleme ve statik site üretimi için React tabanlı bir çatı olan Next.js ile geliştirildi. Duyarlı ve özel biçimlendirme için Tailwind CSS kullanılıyor.",
        name: "Ön yüz",
      },
      {
        details:
          "Uygulama, kimlik doğrulama, kayıtlı profiller ve kalıcı etkileşimler için Node.js ve Supabase kullanıyor.",
        name: "Arka yüz",
      },
      {
        details:
          "Herkese açık kariyer içeriği kaynak kodla birlikte sürümlenir. Supabase, isteğe bağlı referans ve değerlendirme verilerini saklar.",
        name: "Veritabanı",
      },
      {
        details:
          "Sayfa Vercel üzerinde yayımlanıyor; hızlı dağıtımlar ve içeriğin küresel olarak verimli dağıtımı için CI/CD hatlarından yararlanıyor.",
        name: "Dağıtım",
      },
      {
        details:
          "Etkileşimli sohbet özelliği OpenAI'nin GPT API'si ile çalışıyor ve deneyimlerim, becerilerim ve projelerim hakkındaki sorulara dinamik yanıtlar veriyor.",
        name: "Yapay zekâ sohbeti",
      },
      {
        details:
          "Farklı bileşenler arasında verimli ve hafif durum yönetimi için Zustand kullanılıyor; akıcı ve tepkisel bir kullanıcı deneyimi sağlıyor.",
        name: "Durum yönetimi",
      },
      {
        details:
          "Turborepo ile yönetiliyor; projenin farklı parçaları arasında düzenli ve verimli bir geliştirme ortamı sağlıyor.",
        name: "Monorepo kurulumu",
      },
    ],
    title: "Geliştirme hakkında",
  },
};
