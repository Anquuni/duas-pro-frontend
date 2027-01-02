export default {
  seo: {
    "sahifa-sajjadia": {
      title: "Sahifa Sajjadia",
      description: "The complete Sahifa Sajjadia – the book of supplications narrated by Imam Ali ibn al-Husayn.",
    },
    ziyarat: {
      title: "Ziyarat – Salutations to the Imams",
      description: "Browse authentic Ziyarat prayers with Arabic text, transliteration, and translations.",
    },
    home: {
      title: "Discover authentic Islamic supplications",
      description:
        "Explore a growing collection of authentic Islamic duas with Arabic text, line-by-line translations in multiple languages, audio playback, transliteration, and live reading mode for shared recitation.",
    },
    collection: {
      title: "Islamic Dua Collections for Special Occasions",
      description:
        "Discover thematic collections of authentic Islamic duas – for Ramadan, special nights, daily supplications, and more. With Arabic text, translation, audio playback, and live reading mode.",
    },
    blog: {
      title: "Blog",
      description:
        "Explore articles about supplications, Islamic knowledge, technical insights, and updates about the platform.",
    },
  },
  settings: {
    system: {
      title: "System Settings",
      theme: { light: "Light", dark: "Dark" },
      fullscreen: "Fullscreen mode",
    },
    dua: {
      language: {
        title: "{{index}}. Dua Language",
        note: 'The setting is used in the "Reading" mode of a Dua.',
        "not-found": "No language found.",
      },
      arabic: "Arabic",
      transliteration: "Transliteration",
      "second-translation": {
        label: "2nd Translation Language",
        none: "None",
      },
    },
  },
  nav: {
    duas: "Duas",
    collections: "Collections",
    blog: "Blog",
  },
  "dua-card": {
    "read-full": "Read Full Dua",
    "reading-time": "{{minutes}} min read",
  },
  filter: {
    title: "Filter",
    apply: "Apply",
  },
  duas: {
    "search-placeholder": "Search duas...",
  },
  pagination: {
    "show-duas": "Show duas:",
    range: "{{first}} – {{last}} of {{total}} Duas",
  },
  session: {
    "every-day": "Every {{day}}",
  },
  footer: {
    "social-media": "Social Media",
    info: "Info",
    contact: "Contact",
    "privacy-policy": "Privacy Policy",
  },
  profile: {
    "signed-in-as": "Signed in as",
    "planned-sessions": "Planned Live Reading Sessions",
    "no-sessions-title": "No rooms yet",
    "no-sessions-hint": "Open any dua and tap “Live Reading” to create a room.",
    "browse-duas": "Browse Duas",
  },
  dua: {
    by: "Narrated by <i>{{narrator}}</i>",
    views: {
      translation: "Translation",
      reading: "Reading",
      presentation: "Presentation",
    },
  },
  "live-reading": {
    title: "Live Reading",
    placeholder: "Code of the Live Reading",
    "how-to": { title: "How does Live Reading work?" },
    live: "Live",
    code: {
      label: "Code:",
      template: "Code: <strong>{{code}}</strong>",
    },
    participants: "Participants: <strong>{{count}}</strong>",
    host: {
      status: "Host {{status}}",
      online: "online",
      offline: "offline",
    },
    join: {
      title: "Join an existing Live Reading",
      label: "Enter the Live Reading code:",
      validation: "Please enter a code!",
      spelling: "Case does not matter.",
      button: "Join",
      "not-found": "No live reading found for this code.",
      "too-long": "The code can be at most 5 characters long.",
      checking: "Checking…",
    },
    start: {
      title: "Start a Live Reading now",
      description:
        "Start a Live Reading and invite friends to read together. You control which verse you're currently on.",
      button: "Start Live Reading",
    },
    "scan-to-join": "Scan to join",
    plan: {
      title: "Schedule a Live Reading",
      description:
        "Plan a live reading session. A link will be created that lets you start the session as host at any time — as long as it hasn't already started.",
      "email-label": "Your email:",
      "error-invalid": "Please enter a valid email!",
      button: "Schedule Live Reading",
    },
    active: {
      participation: {
        host: "You are the host.",
        participant: "You are participating in the Live Reading room {{code}}.",
      },
      hostStatus: "The host is <strong>{{status}}</strong>.",
      inviteLinkLabel: "Invitation link",
      copied: "Copied",
      leave: "Leave Live Reading",
      followHost: {
        label: "Follow the host",
        description: "Automatically jump to the host's verse. Turn this off to navigate on your own.",
      },
    },
    create: {
      "profile-hint": "Want to host a Live Reading? Sign up and create a session from your profile.",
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
    "start-session": "Start session",
    "qr-code": "QR code",
    edit: "Edit",
    delete: "Delete",
    "download-svg": "Download SVG",
    "delete-confirm": "Delete this session permanently?",
    confirm: "Confirm",
    cancel: "Cancel",
    name: "Name",
    schedule: "Schedule",
    recurring: "Recurring",
    once: "One-time",
    save: "Save",
  },
  audio: {
    "load-error": "The audio could not be loaded. Please try again.",
    speed: "Playback Speed",
    "back-to-settings": "Back to Settings",
    reciter: "Reciter",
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
    "lady-fatimah": "Lady Fatimah",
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
    "islam-quests": "Islam Questions",
  },
};
