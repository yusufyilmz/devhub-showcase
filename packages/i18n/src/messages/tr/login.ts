import type { LoginMessages } from "../en/login";

const googleFailed = "Google ile giriş tamamlanamadı. Tekrar dene ya da şifreni kullan.";

export const loginTr: LoginMessages = {
  siteLoginScreen: {
    "my-dev-studio": {
      backLabel: "← Portfolyoya dön",
      brand: "↗ MyDevStudio",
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
    "my-fitness-app": {
      backLabel: "Demoyu keşfet →",
      brand: "↗ My Fitness Studio",
      description:
        "Özel çalışma alanını açmak için Google ya da My Fitness Studio hesabınla giriş yap.",
      errors: {
        google_failed: googleFailed,
        setup: "Giriş şu anda kullanılamıyor. Kurulumu kontrol et ya da tekrar dene.",
        unconfirmed: "Devam etmeden önce hesabını doğrula.",
      },
      eyebrow: "HER GÜN BİRAZ DAHA İYİ",
      submitLabel: "Günüme başla →",
      titleLines: ["Tekrar hoş geldin,", "kaldığın yerden devam et."] as readonly [string, string],
    },
  },
};
