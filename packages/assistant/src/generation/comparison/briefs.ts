// Fixed test set. Every business, person, price and date here is invented for testing.
// Keep the set unchanged so that results from different prompts and models stay comparable.
export type ComparisonBrief = {
  id: string;
  language: "en" | "tr";
  text: string;
};

export const comparisonBriefs: readonly ComparisonBrief[] = [
  {
    id: "en-01-ceramics",
    language: "en",
    text: "Fictional ceramics studio Clay Hollow in Bristol. Wheel classes on Tuesdays, 45 GBP per session. Founded 2016. Book through the contact page.",
  },
  {
    id: "en-02-bike",
    language: "en",
    text: "Fictional bike repair shop Spoke and Sprocket in Leeds. Same-day service. Tune-up from 30 GBP. Open Monday to Saturday.",
  },
  {
    id: "en-03-wedding",
    language: "en",
    text: "Fictional wedding photographer Lena Marsh, based in Oslo. Packages for elopements and full days. Ask for a quote.",
  },
  {
    id: "en-04-architecture",
    language: "en",
    text: "Fictional architecture practice Northline Studio. Residential projects only. Founded by two architects in 2011. Six finished houses on the portfolio.",
  },
  {
    id: "en-05-dogs",
    language: "en",
    text: "Fictional dog trainer Paws and Path. Puppy course of 8 weeks costs 120 USD in total. Group walks on Sundays at 9.",
  },
  {
    id: "en-06-garden",
    language: "en",
    text: "Fictional community garden Green Corner. Volunteers welcome on Saturday mornings. Sign-up form is on the contact page.",
  },
  {
    id: "en-07-copy",
    language: "en",
    text: "Fictional copywriter for B2B software. Case studies and landing pages. Average turnaround is 5 working days. Clients in Europe.",
  },
  {
    id: "en-08-tea",
    language: "en",
    text: "Fictional tea shop Leaf and Lantern. Loose tea from 12 EUR per 100 g. Tasting evenings by reservation.",
  },
  {
    id: "en-09-physio",
    language: "en",
    text: "Fictional physiotherapy clinic Harbour Physio. Appointments within 48 hours. Initial assessment costs 60 EUR.",
  },
  {
    id: "en-10-piano",
    language: "en",
    text: "Fictional piano teacher Ines Duarte. Lessons for adults and children, one hour, 35 EUR. Online lessons are available.",
  },
  {
    id: "tr-01-fotograf",
    language: "tr",
    text: "Fiktif fotoğrafçı Deniz Aydın, İstanbul'da çalışıyor. Ürün çekimleri ve portre paketleri var. 2018'den beri çalışıyor. Fiyat için iletişim sayfasına yazın.",
  },
  {
    id: "tr-02-pastane",
    language: "tr",
    text: "Fiktif pastane Un Kutusu, Kadıköy'de. Her gün taze pasta yapılıyor. Sipariş için en az 24 saat önceden haber verin.",
  },
  {
    id: "tr-03-mimar",
    language: "tr",
    text: "Fiktif iç mimarlık ofisi Oda Atölye. Konut projeleri yapıyoruz ve 12 proje tamamladık. Keşif ücreti 1.500 TL.",
  },
  {
    id: "tr-04-yoga",
    language: "tr",
    text: "Fiktif yoga stüdyosu Sakin Nefes. Aylık üyelik 1.200 TL. Sabah ve akşam dersleri var.",
  },
  {
    id: "tr-05-dis",
    language: "tr",
    text: "Fiktif diş kliniği Gülüş Klinik. İlk muayene ücretsiz. Randevu için formu kullanın.",
  },
  {
    id: "tr-06-kuafor",
    language: "tr",
    text: "Fiktif kuaför Makas Ev, Ankara'da. Gelin saçı ve bakım paketleri var. Randevu zorunludur.",
  },
  {
    id: "tr-07-kariyer",
    language: "tr",
    text: "Fiktif kariyer danışmanı Elif Karaca. 5 yıllık deneyimi var. Özgeçmiş hazırlama ve mülakat koçluğu veriyor. Paket 2.500 TL.",
  },
  {
    id: "tr-08-yayinevi",
    language: "tr",
    text: "Fiktif yayınevi Kırmızı Kapı. Yılda 8 kitap yayımlıyoruz. Yazar başvuruları için e-posta: basvuru@kirmizikapi.example.",
  },
  {
    id: "tr-09-seramik",
    language: "tr",
    text: "Fiktif seramik atölyesi Toprak Ev. Hafta sonu atölyeleri ve hediye kartları var. Kurs ücreti 900 TL.",
  },
  {
    id: "tr-10-peyzaj",
    language: "tr",
    text: "Fiktif peyzaj firması Yeşil Çizgi. Balkon ve bahçe tasarımı yapıyoruz. Keşif ücretsiz. 2014'ten beri hizmet veriyoruz.",
  },
];
