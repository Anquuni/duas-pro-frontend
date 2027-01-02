export default {
  seo: {
    "sahifa-sajjadia": {
      title: "Sahifa Sadschadiyya",
      description:
        "Die vollständige Sahifa Sadschadiyya – das Buch der Bittgebete, überliefert von Imam Ali ibn al-Husain.",
    },
    ziyarat: {
      title: "Ziyarat – Grüße an die Imame",
      description: "Entdecke authentische Ziyarat-Gebete mit arabischem Text, Umschrift und Übersetzungen.",
    },
    home: {
      title: "Authentische islamische Bittgebete entdecken",
      description:
        "Entdecke eine wachsende Sammlung authentischer islamischer Duas mit arabischem Text, zeilenweiser Übersetzung in vielen Sprachen, Audio-Wiedergabe, Umschrift und einem Live-Lesemodus für gemeinsames Rezitieren.",
    },
    collection: {
      title: "Islamische Dua-Sammlungen für besondere Anlässe",
      description:
        "Finde thematische Sammlungen authentischer islamischer Duas – für Ramadan, besondere Nächte, tägliche Bittgebete und mehr. Mit arabischem Text, Übersetzung, Audio-Wiedergabe und Live-Lesemodus.",
    },
    blog: {
      title: "Blog",
      description:
        "Entdecke Beiträge zu Bittgebeten, islamischem Wissen, technischen Einblicken und Neuigkeiten rund um die Plattform.",
    },
  },
  settings: {
    system: {
      title: "System Einstellungen",
      theme: { light: "Hell", dark: "Dunkel" },
      fullscreen: "Vollbildmodus",
    },
    dua: {
      language: {
        title: "{{index}}. Dua Sprache",
        note: 'Diese Einstellung wird im "Lese"-Modus eines Dua verwendet.',
        "not-found": "Keine Sprache gefunden.",
      },
      arabic: "Arabisch",
      transliteration: "Umschrift",
      "second-translation": {
        label: "2. Übersetzungssprache",
        none: "Keine",
      },
    },
  },
  nav: {
    duas: "Bittgebete",
    collections: "Sammlungen",
    blog: "Blog",
  },
  "dua-card": {
    "read-full": "Vollständiges Dua lesen",
    "reading-time": "{{minutes}} Min. Lesedauer",
  },
  filter: {
    title: "Filter",
    apply: "Anwenden",
  },
  duas: {
    "search-placeholder": "Bittgebete suchen...",
  },
  pagination: {
    "show-duas": "Duas anzeigen:",
    range: "{{first}} – {{last}} von {{total}} Duas",
  },
  session: {
    "every-day": "Jeden {{day}}",
  },
  footer: {
    "social-media": "Social Media",
    info: "Info",
    contact: "Kontakt",
    "privacy-policy": "Datenschutz",
  },
  profile: {
    "signed-in-as": "Angemeldet als",
    "planned-sessions": "Geplante Live-Lesungen",
    "no-sessions-title": "Noch keine Räume",
    "no-sessions-hint": "Öffne ein beliebiges Dua und tippe auf „Live-Lesung“, um einen Raum zu erstellen.",
    "browse-duas": "Duas durchstöbern",
  },
  dua: {
    by: "Überliefert von <i>{{narrator}}</i>",
    views: {
      translation: "Übersetzung",
      reading: "Lesen",
      presentation: "Präsentation",
    },
  },
  "live-reading": {
    title: "Live-Lesung",
    placeholder: "Code der Live-Lesung",
    "how-to": { title: "Wie funktioniert Live-Lesung?" },
    live: "Live",
    code: {
      label: "Code:",
      template: "Code: <strong>{{code}}</strong>",
    },
    participants: "Teilnehmer: <strong>{{count}}</strong>",
    host: {
      status: "Host {{status}}",
      online: "online",
      offline: "offline",
    },
    join: {
      title: "Einer bestehenden Live-Lesung beitreten",
      label: "Gib den Code der Live-Lesung ein:",
      validation: "Bitte einen Code eingeben!",
      spelling: "Groß- und Kleinschreibung wird nicht berücksichtigt.",
      button: "Beitreten",
      "not-found": "Kein Live-Lesungs-Raum mit diesem Code gefunden.",
      "too-long": "Der Code darf höchstens 5 Zeichen lang sein.",
      checking: "Prüfe…",
    },
    start: {
      title: "Live-Lesung jetzt starten",
      description:
        "Starte eine Live-Lesung und lade Freunde ein, gemeinsam zu lesen. Du bestimmst, bei welchem Vers ihr gerade seid.",
      button: "Live-Lesung starten",
    },
    "scan-to-join": "Scannen zum Beitreten",
    plan: {
      title: "Live-Lesung planen",
      description:
        "Plane eine Live-Lesung. Es wird ein Link erstellt, mit dem du die Sitzung jederzeit als Host starten kannst – solange sie noch nicht begonnen hat.",
      "email-label": "Deine E-Mail:",
      "error-invalid": "Bitte eine gültige E-Mail eingeben!",
      button: "Live-Lesung planen",
    },
    active: {
      participation: {
        host: "Du bist der Host.",
        participant: "Du nimmst im Live-Lesungs-Raum {{code}} teil.",
      },
      hostStatus: "Der Host ist <strong>{{status}}</strong>.",
      inviteLinkLabel: "Einladungs-Link",
      copied: "Kopiert",
      leave: "Live-Lesung verlassen",
      followHost: {
        label: "Dem Host folgen",
        description: "Automatisch zum Vers des Hosts springen. Deaktiviere dies, um selbst zu navigieren.",
      },
    },
    create: {
      "profile-hint":
        "Möchtest du eine Live-Lesung hosten? Registriere dich und erstelle eine Sitzung in deinem Profil.",
    },
    "no-host": {
      title: "Nur der Host kann dies tun",
      description:
        "Als Teilnehmer kannst du nicht zu einem anderen Vers springen. Diese Funktion ist exklusiv für den Host der Live-Lesung.",
      "learn-more": "Mehr erfahren",
    },
    faq: {
      title: "Häufige Fragen",
      q1: "Was ist eine Live-Lesung?",
      a1: "Bei einer Live-Lesung liest eine ganze Gruppe ein Dua gemeinsam und synchron. Der Host bestimmt, bei welchem Vers alle sind, sodass du auf deinem eigenen Handy in Echtzeit mitlesen kannst.",
      q2: "Wie deaktiviere ich das automatische Springen?",
      a2: "Öffne während der Lesung das Live-Lesungs-Fenster und deaktiviere <strong>„Dem Host folgen“</strong>. Dann kannst du dich frei durch die Verse bewegen und es jederzeit wieder aktivieren, um dich erneut mit dem Host zu synchronisieren.",
      q3: "Kann ich trotzdem die Sprache ändern?",
      a3: "Ja. Synchronisiert wird nur der aktuelle Vers – jede lesende Person wählt Anzeigesprache und Übersetzung unabhängig in den Einstellungen.",
      q4: "Wie verlasse ich die Live-Lesung?",
      a4: "Öffne das Live-Lesungs-Fenster und tippe auf <strong>„Live-Lesung verlassen“</strong> oder schließe einfach die Seite. Mit demselben Code kannst du jederzeit wieder beitreten.",
    },
    landing: {
      "seo-description": "Nimm an der Live-Lesung bei {{name}} teil.",
      "room-label": "Live-Lesungs-Raum",
      "live-now": "Jetzt live",
      "currently-reading": "Die Gemeinde liest gerade",
      "at-verse": "Vers {{verse}}",
      "join-now": "Jetzt teilnehmen",
      "not-live": "Aktuell keine Live-Lesung",
      "not-live-description":
        "In diesem Raum läuft gerade keine Lesung. Sobald die Moschee eine Lesung startet, kannst du von dieser Seite aus teilnehmen. Schau einfach später noch einmal vorbei.",
    },
    flyer: {
      back: "Zurück",
      print: "Drucken / Als PDF speichern",
      eyebrow: "Gemeinsam mitlesen",
      headline: "Scanne den Code, um an unserer Live-Lesung auf deinem Handy teilzunehmen.",
      "code-label": "Oder gib den Code ein",
      "step-1": "Scanne den QR-Code mit der Kamera deines Handys.",
      "step-2": "Warte, bis die Lesung gestartet ist – du siehst dann, welches Dua gelesen wird.",
      "step-3": "Tippe auf „Jetzt teilnehmen“ und lies synchron mit der Gemeinde mit.",
      "or-visit": "Oder besuche",
    },
    assign: {
      "dialog-title": "Live-Lesung",
      "dialog-description":
        "Ordne <strong>{{dua}}</strong> einem deiner Räume zu oder erstelle einen neuen Raum. Jeder Raum hat einen festen Code, den du ausdrucken und wiederverwenden kannst.",
      "existing-heading": "Bestehenden Raum verwenden",
      "existing-hint": "Richte einen deiner Räume auf dieses Dua aus – der Code bleibt gleich.",
      or: "oder",
      "new-heading": "Neuen Raum erstellen",
      "name-placeholder": "z. B. Hauptgebetssaal",
      "assign-button": "Dieses Dua zuordnen",
      assigning: "Wird zugeordnet…",
      "create-button": "Raum erstellen",
      creating: "Wird erstellt…",
      "assign-success": "Dua deinem Raum zugeordnet.",
      error: "Etwas ist schiefgelaufen.",
    },
  },
  "session-card": {
    flyer: "Flyer / Drucken",
    "start-session": "Sitzung starten",
    "qr-code": "QR-Code",
    edit: "Bearbeiten",
    delete: "Löschen",
    "download-svg": "SVG herunterladen",
    "delete-confirm": "Diese Sitzung dauerhaft löschen?",
    confirm: "Bestätigen",
    cancel: "Abbrechen",
    name: "Name",
    schedule: "Zeitplan",
    recurring: "Wiederkehrend",
    once: "Einmalig",
    save: "Speichern",
  },
  audio: {
    "load-error": "Audio konnte nicht geladen werden. Bitte versuche es erneut.",
    speed: "Geschwindigkeit",
    "back-to-settings": "Zurück zu den Einstellungen",
    reciter: "Rezitator",
  },
  type: {
    dua: "Dua",
    ziyarat: "Ziyarat",
    munajat: "Munajat",
    amal: "Amal",
    salawat: "Salawat",
    salat: "Salaat",
    tasbihat: "Tasbihat",
  },
  narrator: {
    "prophet-muhammad": "Prophet Muhammad",
    "imam-ali": "Imam Ali",
    "lady-fatimah": "Sayyida Fatimah",
    "imam-hasan": "Imam Hasan",
    "imam-hussain": "Imam Husayn",
    "imam-sajjad": "Imam Ali Zayn al-Abidin",
    "imam-baqir": "Imam Muhammad al-Baqir",
    "imam-sadiq": "Imam Ja'far al-Sadiq",
    "imam-kadhim": "Imam Musa al-Kadhim",
    "imam-ridha": "Imam Ali al-Ridha",
    "imam-jawad": "Imam Muhammad al-Jawad",
    "imam-hadi": "Imam Ali al-Hadi",
    "imam-askari": "Imam Hasan al-Askari",
    "imam-mahdi": "Imam Muhammad al-Mahdi",
  },
  topic: {
    "islam-quests": "Islam-Fragen",
  },
};
