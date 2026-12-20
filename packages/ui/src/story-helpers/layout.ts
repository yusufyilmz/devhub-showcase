/** Example host-supplied translations, shared by the two layout stories. */
export const turkishLayout = {
  companionLabels: { hide: "Asistanı gizle", settings: "Asistan", show: "Asistanı göster" },
  footerGroups: exampleFooter("/login", true),
  footerLabels: {
    createWebsite: "Siteni oluştur",
    description: "Sana benzeyen bir şey kur ve hepsini tek yerden yönet.",
    navigation: "Alt bilgi gezinmesi",
  },
  homeHref: "/tr",
};

export function exampleFooter(accountHref: string, turkish = false) {
  const home = turkish ? "/tr" : "/";
  const signedIn = accountHref !== "/login";
  return [
    {
      links: [
        {
          href: accountHref,
          label: signedIn
            ? turkish
              ? "Stüdyoyu aç"
              : "Open studio"
            : turkish
              ? "Giriş yap"
              : "Sign in",
        },
        { href: "/studio/billing", label: turkish ? "Planlar" : "Plans" },
      ],
      title: turkish ? "Stüdyo" : "Studio",
    },
    {
      links: [
        { href: `${home}#examples`, label: turkish ? "Site örnekleri" : "Website examples" },
        { href: `${home}#features`, label: turkish ? "Stüdyo özellikleri" : "Studio features" },
        { href: `${home}#section-library`, label: turkish ? "Nasıl çalışır" : "How it works" },
      ],
      title: turkish ? "Keşfet" : "Explore",
    },
    {
      links: [
        { href: `${home}#questions`, label: turkish ? "Sık sorulan sorular" : "Common questions" },
        { href: "/auth/privacy", label: turkish ? "Gizlilik Politikası" : "Privacy Policy" },
        { href: "/auth/terms", label: turkish ? "Hizmet Koşulları" : "Terms of Service" },
        {
          external: true,
          href: "https://github.com/yusufyilmz/devhub-showcase",
          label: turkish ? "GitHub'da kaynak kodu" : "Source on GitHub",
        },
      ],
      title: turkish ? "Kaynaklar" : "Resources",
    },
  ];
}
