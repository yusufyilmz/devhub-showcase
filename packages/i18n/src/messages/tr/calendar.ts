import type { CalendarMessages } from "../en/calendar";

export const calendarTr: CalendarMessages = {
  agendaDetails: {
    activityDetails: "Etkinlik ayrıntıları",
    backToDayAgenda: "Güne dön",
    rescheduleDescription:
      "Yalnızca bu etkinlik taşınır. Tekrarlayan plan aynı kalır. Taşımadan önce tamamlanmış ya da atlanmış öğeleri yeniden aç.",
    rescheduleTitle: "Bu tekrarı yeniden planla",
    saveDateTime: "Tarih ve saati kaydet",
  },
  agendaItem: {
    completed: "Tamamlandı",
    sources: {
      fitness: "Fitness",
      "google-calendar": "Google Takvim",
      "google-tasks": "Google Görevler",
      studio: "Stüdyo",
    },
  },
  calendarGrid: {
    addTaskFor: "{date} için görev ekle",
    dragMonthHint: "Bir öğeyi yeniden planlamak için başka bir güne sürükle.",
    dragWeekHint: "Bir öğeyi bir saate ya da Saatsiz satırına sürükle.",
    itemCount: {
      one: "{count} öğe",
      other: "{count} öğe",
    },
    month: "Ay",
    monthCalendar: "Ay takvimi",
    navigation: "Takvim gezintisi",
    next: "Sonraki {unit}",
    noTime: "Saatsiz",
    open: "Aç",
    previous: "Önceki {unit}",
    select: "Seç",
    selectedDayItems: "Seçili günün öğeleri",
    showItemsFor: "{date} için {description} göster",
    time: "Saat",
    today: "Bugün",
    units: {
      month: "ay",
      week: "hafta",
    },
    view: "Takvim görünümü",
    week: "Hafta",
    weekCalendar: "Hafta takvimi",
    weekdays: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"],
  },
  dayAgenda: {
    agendaFor: "{date} ajandası",
    noTimeSet: "Saat belirlenmemiş",
    nothingScheduled: "Planlanmış bir şey yok",
  },
  eventRow: {
    completeTitle: "{title} öğesini tamamla",
    noTime: "Saatsiz",
    skipped: "Atlandı",
  },
  inlineTasks: {
    complete: "{title} durumunu değiştir",
    edit: "{title} görevini yeniden adlandır",
    field: "Görev adı",
    fitness: "Egzersiz takvimi",
    quick: "Hızlı ekle",
    retry: "Kaydedilemedi. Görevi kontrol edip tekrar deneyin.",
    title: "Stüdyo görevleri",
    toggle: "Hızlı düzenle",
  },
  scheduleFields: {
    date: "Tarih",
    time: "Saat",
  },
  taskForm: {
    addTask: "Görev ekle",
    cancel: "İptal",
    completed: "Tamamlandı",
    description: "Açıklama",
    saveChanges: "Değişiklikleri kaydet",
    saving: "Kaydediliyor…",
    timeOptional: "Saat (isteğe bağlı)",
    title: "Başlık",
  },
};
