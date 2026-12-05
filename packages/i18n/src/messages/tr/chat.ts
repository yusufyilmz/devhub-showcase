import type { ChatMessages } from "../en/chat";

export const chatTr: ChatMessages = {
  chatMessages: {
    cvWelcomeMessage:
      "Merhaba! Yusuf Yılmaz’ın deneyimi, becerileri ya da projeleri hakkındaki sorularında yardımcı olmak için buradayım. Geçmişini ya da merak ettiğin her şeyi sormaktan çekinme!",
    failureMessage:
      "Üzgünüm! İsteğini işlerken sorun yaşadım. Tekrar deneyebilir ya da başka bir şey sorabilir misin?",
    goodbyeMessage: "Benimle sohbet ettiğin için teşekkürler! İyi günler!",
    greetingMessage:
      "Merhaba! Yusuf Yılmaz hakkında neyi öğrenmek istersin? Yardımcı olmak için buradayım!",
    notMeaningfulMessage:
      "Mesajın Yusuf’un deneyimiyle ilgili görünmüyor. Becerileri, projeleri ya da mesleki geçmişi hakkında sormaktan çekinme!",
    outOfTopicMessage:
      "Sorun Yusuf’un deneyimi ya da becerileriyle ilgili görünmüyor. Projeleri, geçmişi ya da kariyeri hakkında her şeyi sormaktan çekinme!",
    processErrorMessage:
      "Tam olarak anlayamadım. Başka bir şekilde ifade edebilir ya da farklı bir soru sorabilir misin?",
    referralFinishMessage:
      "Geri bildirimin için çok teşekkür ederim! Çok değerli ve Yusuf’un profesyonel deneyimini göstermek için paha biçilmez olacak.",
    referralWelcomeMessage:
      'Merhaba! Geri bildirim vermek için zaman ayırdığın için teşekkürler. Görüşlerin, Yusuf’un deneyimini göstermede çok yardımcı olacak. Yusuf ile çalışmak hakkındaki düşüncelerini paylaş: projeleri, ekip çalışması ya da iş birliğinizin diğer yönleri hakkında. Başlamak istersen lütfen sadece "merhaba" yaz.',
    simpleResponseMessage:
      "Anladım! Başka soruların ya da daha fazla ayrıntıya ihtiyacın olursa bana haber ver.",
    titles: {
      cvWelcome: "Yusuf’un DevHub Sohbet Asistanına Hoş Geldin",
      error: "Hay aksi!",
      goodbye: "Hoşça kal!",
      referralWelcome: "Yusuf’un Referans Sohbet Asistanına Hoş Geldin",
    },
    unknownMessage: "Üzgünüm, buna nasıl yanıt vereceğimi bilemiyorum.",
  },
  chatSectionInput: {
    placeholders: {
      cv: "Yusuf hakkında bana sor...",
      end: "Sohbet sona erdi...",
      referral: "Yusuf için bir referans bırakın...",
    },
    sendMessage: "Mesaj gönder",
  },
  chatWindow: {
    enterToSend: "ile gönder",
    newChat: "Yeni sohbet",
    studio: {
      badge: "Stüdyo",
      description: "Web’deki köşen için yaratıcı bir yol arkadaşı.",
      eyebrow: "Stüdyo Asistanı",
      label: "Stüdyo asistanı",
      note: "Her değişikliği kaydedilmeden önce sen incelersin.",
      placeholder: "Ne oluşturmak istersin?",
      placeholderStarted: "Sohbete devam et…",
      starters: [
        {
          detail: "Doğru kelimeleri bul.",
          prompt: "Profesyonel özetimi geliştirmeme yardım et.",
          title: "Özetimi geliştir",
        },
        {
          detail: "İşlerin parlasın.",
          prompt: "Proje açıklamalarımı daha anlaşılır yapmama yardım et.",
          title: "Proje metinlerini düzenle",
        },
        {
          detail: "Hepsini bir araya getir.",
          prompt: "Portfolyomu düzenlememe yardım et.",
          title: "Portfolyomu düzenle",
        },
      ],
      startersLabel: "Ya da bir başlangıç seç",
      title: "Nereden",
      titleAccent: "başlamak istersin?",
      working: "Önerin hazırlanıyor…",
      workspaceLink: "Portfolyo düzenleyici",
    },
    visitor: {
      badge: "Asistan",
      description: "Yayımlanan deneyim, projeler ve beceriler hakkında sor.",
      eyebrow: "Portfolyo Asistanı",
      label: "Portfolyo asistanı",
      note: "Yanıtlar yalnızca yayımlanan portfolyodan gelir.",
      placeholder: "Bu portfolyo hakkında sor…",
      placeholderStarted: "Devam sorusu sor…",
      starters: [
        {
          detail: "Öne çıkan işleri gör.",
          prompt: "Hangi projeler öne çıkıyor?",
          title: "Öne çıkan projeler",
        },
        {
          detail: "Roller ve öne çıkanlar.",
          prompt: "Hangi deneyimler listeleniyor?",
          title: "Deneyim",
        },
        {
          detail: "Araçlar ve güçlü yanlar.",
          prompt: "Hangi beceriler öne çıkıyor?",
          title: "Beceriler",
        },
      ],
      startersLabel: "Ya da bir soru seç",
      title: "Neyi öğrenmek istersin,",
      titleAccent: "{name} hakkında?",
      working: "Yanıtın hazırlanıyor…",
      workspaceLink: "Portfolyoya dön",
    },
  },
};
