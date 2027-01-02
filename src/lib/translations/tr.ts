export default {
  seo: {
    "sahifa-sajjadia": {
      title: "Sahife-i Seccadiyye",
      description: "Tam Sahife-i Seccadiyye – İmam Ali ibn Hüseyin'den rivayet edilen dua kitabı.",
    },
    ziyarat: {
      title: "Ziyaret – İmamlara Selamlar",
      description: "Arapça metin, transliterasyon ve çevirilerle otantik Ziyaret dualarını keşfet.",
    },
    home: {
      title: "Otantik İslami duaları keşfet",
      description:
        "Arapça metin, birçok dilde satır satır çeviri, sesli okuma, transliterasyon ve birlikte okumak için canlı okuma modu ile sürekli büyüyen otantik İslami dua koleksiyonunu keşfet.",
    },
    collection: {
      title: "Özel zamanlar için İslami dua koleksiyonları",
      description:
        "Ramazan, özel geceler, günlük dualar ve daha fazlası için tematik olarak düzenlenmiş otantik İslami dua koleksiyonlarını bul. Arapça metin, çeviri, sesli okuma ve canlı okuma modu ile.",
    },
    blog: {
      title: "Blog",
      description:
        "Dualar, İslami bilgiler, teknik içerikler ve platformla ilgili yenilikler hakkında yazıları keşfet.",
    },
  },
  settings: {
    system: {
      title: "Sistem Ayarları",
      theme: { light: "Açık", dark: "Koyu" },
      fullscreen: "Tam ekran modu",
    },
    dua: {
      language: {
        title: "{{index}}. Dua dili",
        note: 'Bu ayar, bir duanın "okuma" modunda kullanılır.',
        "not-found": "Dil bulunamadı.",
      },
      arabic: "Arapça",
      transliteration: "Transliterasyon",
      "second-translation": {
        label: "2. Çeviri Dili",
        none: "Yok",
      },
    },
  },
  nav: {
    duas: "Dualar",
    collections: "Koleksiyonlar",
    blog: "Blog",
  },
  "dua-card": {
    "read-full": "Duanın tamamını oku",
    "reading-time": "{{minutes}} dk okuma",
  },
  filter: {
    title: "Filtre",
    apply: "Uygula",
  },
  duas: {
    "search-placeholder": "Dua ara...",
  },
  pagination: {
    "show-duas": "Duaları göster:",
    range: "{{total}} duadan {{first}} – {{last}}",
  },
  session: {
    "every-day": "Her {{day}}",
  },
  footer: {
    "social-media": "Sosyal Medya",
    info: "Bilgi",
    contact: "İletişim",
    "privacy-policy": "Gizlilik Politikası",
  },
  profile: {
    "signed-in-as": "Oturum açan:",
    "planned-sessions": "Planlanmış Canlı Okuma Oturumları",
    "no-sessions-title": "No rooms yet",
    "no-sessions-hint": "Open any dua and tap “Live Reading” to create a room.",
    "browse-duas": "Browse Duas",
  },
  dua: {
    by: "<i>{{narrator}}</i> tarafından rivayet edilmiştir",
    views: {
      translation: "Çeviri",
      reading: "Okuma",
      presentation: "Sunum",
    },
  },
  "live-reading": {
    title: "Canlı Okuma",
    placeholder: "Canlı okuma kodu",
    "how-to": { title: "Canlı okuma nasıl çalışır?" },
    live: "Canlı",
    code: {
      label: "Kod:",
      template: "Kod: <strong>{{code}}</strong>",
    },
    participants: "Katılımcılar: <strong>{{count}}</strong>",
    host: {
      status: "Sunucu {{status}}",
      online: "çevrimiçi",
      offline: "çevrimdışı",
    },
    join: {
      title: "Mevcut bir canlı okumaya katıl",
      label: "Canlı okuma kodunu gir:",
      validation: "Lütfen bir kod girin!",
      spelling: "Büyük/küçük harf duyarlı değildir.",
      button: "Katıl",
      "not-found": "No live reading found for this code.",
      "too-long": "Kod en fazla 5 karakter uzunluğunda olabilir.",
      checking: "Checking…",
    },
    start: {
      title: "Canlı okumayı başlat",
      description:
        "Bir canlı okuma başlat ve arkadaşlarını birlikte okumaya davet et. Hangi ayette olduğunuzu sen belirliyorsun.",
      button: "Canlı okumayı başlat",
    },
    "scan-to-join": "Katılmak için tara",
    plan: {
      title: "Canlı okuma planla",
      description:
        "Bir canlı okuma planla. Oturumu başlatabilmen için sana bir bağlantı oluşturulur – henüz başlamamış olduğu sürece.",
      "email-label": "E-posta adresin:",
      "error-invalid": "Lütfen geçerli bir e-posta girin!",
      button: "Canlı okuma planla",
    },
    active: {
      participation: {
        host: "Sen sunucusun.",
        participant: "Canlı okuma odası {{code}} içinde yer alıyorsun.",
      },
      hostStatus: "Sunucu <strong>{{status}}</strong> durumda.",
      inviteLinkLabel: "Davet bağlantısı",
      copied: "Kopyalandı",
      leave: "Canlı okumadan ayrıl",
      followHost: {
        label: "Sunucuyu takip et",
        description: "Sunucunun ayetine otomatik olarak geç. Kendin gezinmek için bunu kapat.",
      },
    },
    create: {
      "profile-hint": "Canlı okuma başlatmak mı istiyorsun? Kaydol ve profilinden bir oturum oluştur.",
    },
    "no-host": {
      title: "Only the host can do this",
      description:
        "As a participant you can't jump to another verse. This is reserved for the host of the live reading.",
      "learn-more": "Learn more",
    },
    faq: {
      title: "Frequently asked questions",
      q1: "What is a Live Reading?",
      a1: "A Live Reading lets a whole group read a dua together, in sync. The host controls which verse everyone is on, so you can follow along on your own phone in real time.",
      q2: "How do I turn off the automatic jumping?",
      a2: "While in a reading, open the Live Reading panel and turn off <strong>“Follow the host”</strong>. You can then move through the verses on your own, and turn it back on any time to re-sync with the host.",
      q3: "Can I still change the language?",
      a3: "Yes. Only the current verse is synced — every reader chooses their own display language and translation independently in the settings.",
      q4: "How do I leave the Live Reading?",
      a4: "Open the Live Reading panel and tap <strong>“Leave Live Reading”</strong>, or simply close the page. You can rejoin any time with the same code.",
    },
    landing: {
      "seo-description": "Join the live reading at {{name}}.",
      "room-label": "Live Reading Room",
      "live-now": "Live now",
      "currently-reading": "The community is currently reading",
      "at-verse": "Verse {{verse}}",
      "join-now": "Join now",
      "not-live": "No live reading right now",
      "not-live-description":
        "There is no active reading in this room at the moment. When the mosque starts a reading, you'll be able to join from this page. Feel free to check back later.",
    },
    flyer: {
      back: "Back",
      print: "Print / Save as PDF",
      eyebrow: "Read along together",
      headline: "Scan the code to join our live reading on your phone.",
      "code-label": "Or enter the code",
      "step-1": "Scan the QR code with your phone's camera.",
      "step-2": "Wait until the reading has started — you'll see which dua is being read.",
      "step-3": "Tap “Join now” and read along, in sync with the community.",
      "or-visit": "Or visit",
    },
    assign: {
      "dialog-title": "Live Reading",
      "dialog-description":
        "Assign <strong>{{dua}}</strong> to one of your rooms, or create a new room. Each room has a fixed code you can print and reuse.",
      "existing-heading": "Use an existing room",
      "existing-hint": "Point one of your rooms at this dua — its code stays the same.",
      or: "or",
      "new-heading": "Create a new room",
      "name-placeholder": "e.g. Main Prayer Hall",
      "assign-button": "Assign this dua",
      assigning: "Assigning…",
      "create-button": "Create room",
      creating: "Creating…",
      "assign-success": "Dua assigned to your room.",
      error: "Something went wrong.",
    },
  },
  "session-card": {
    flyer: "Flyer / Print",
    "start-session": "Oturumu başlat",
    "qr-code": "QR kod",
    edit: "Düzenle",
    delete: "Sil",
    "download-svg": "SVG indir",
    "delete-confirm": "Bu oturumu kalıcı olarak silmek istiyor musun?",
    confirm: "Onayla",
    cancel: "İptal",
    name: "Ad",
    schedule: "Zamanlama",
    recurring: "Tekrarlayan",
    once: "Tek seferlik",
    save: "Kaydet",
  },
  audio: {
    "load-error": "Ses yüklenemedi. Lütfen tekrar deneyin.",
    speed: "Hız",
    "back-to-settings": "Ayarlar sayfasına geri dön",
    reciter: "Okuyucu",
  },
  type: {
    dua: "Dua",
    ziyarat: "Ziyaret",
    munajat: "Münacat",
    amal: "Amel",
    salawat: "Salavat",
    salat: "Namaz",
    tasbihat: "Tesbihat",
  },
  narrator: {
    "prophet-muhammad": "Peygamber Muhammed",
    "imam-ali": "İmam Ali",
    "lady-fatimah": "Seyyide Fatıma",
    "imam-hasan": "İmam Hasan",
    "imam-hussain": "İmam Hüseyin",
    "imam-sajjad": "İmam Ali Zeynel Abidin",
    "imam-baqir": "İmam Muhammed el-Bakır",
    "imam-sadiq": "İmam Cafer es-Sadık",
    "imam-kadhim": "İmam Musa el-Kazım",
    "imam-ridha": "İmam Ali er-Rıza",
    "imam-jawad": "İmam Muhammed el-Cevad",
    "imam-hadi": "İmam Ali el-Hadi",
    "imam-askari": "İmam Hasan el-Askeri",
    "imam-mahdi": "İmam Muhammed el-Mehdi",
  },
  topic: {
    "islam-quests": "İslam Soruları",
  },
};
