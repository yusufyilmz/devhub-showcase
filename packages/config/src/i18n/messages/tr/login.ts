import type { LoginMessages } from "../en/login";

const googleFailed = "Google ile giriş tamamlanamadı. Tekrar dene ya da şifreni kullan.";

export const loginTr: LoginMessages = {
  form: {
    access: "Çalışma alanına erişim",
    email: "E-posta",
    emailPlaceholder: "ornek@example.com",
    failure: "Giriş yapılamadı.",
    google: "Google ile devam et",
    hidePassword: "Şifreyi gizle",
    invalidEmail: "Geçerli bir e-posta adresi gir.",
    invalidEmailHint: "Örneğin ornek@example.com.",
    localFailure: "Yerel giriş başarısız oldu.",
    localLogin: "Yerel test kullanıcısı olarak devam et",
    localNotice: "Yalnızca geliştirme için · Yerel Supabase test hesabını kullanır",
    orEmail: "veya e-posta ile giriş yap",
    password: "Şifre",
    showPassword: "Şifreyi göster",
    signingIn: "Giriş yapılıyor…",
    visualDescription: "Kayıtlı çalışmalarına erişmek ve hesabını yönetmek için giriş yap.",
    visualTitle: "Kaldığın yerden devam et.",
  },
  siteLoginScreen: {
    mystudio: {
      backLabel: "← Portfolyoya dön",
      brand: "↗ MyStudio",
      description:
        "Portfolyonu ve indirilebilir CV'ni oluşturmak için giriş yap. Bilgilerin, yayımlayana kadar özel kalır.",
      errors: {
        google_failed: googleFailed,
        not_owner: "Lütfen doğrulanmış bir Google hesabıyla giriş yap.",
        setup: "Portfolyo depolama hazır değil. Önce Supabase geçişini tamamla.",
      },
      eyebrow: "İÇERİĞİN, KONTROLÜN",
      submitLabel: "Stüdyoyu aç →",
      titleLines: ["Portfolyo stüdyona", "hoş geldin."] as readonly [string, string],
    },
  },
};
