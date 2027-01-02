// New duas.pro frontend (docs/aufgaben/umzug-nuxt.md), modelled on gomosque-app/apps/web.
// Data comes straight from the public Supabase API, in the browser as well as during SSR: the app has
// no server of its own, so nothing here may depend on server routes.
//
// DUASPRO_APP=1 (pnpm build:app) builds the app instead: a static SPA without SSR.
const isApp = process.env.DUASPRO_APP === "1";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  devtools: { enabled: true },
  ssr: !isApp,
  // Own build and output folders, so an app build never clobbers a running dev server or the web build
  ...(isApp ? { buildDir: ".nuxt-app", nitro: { output: { dir: ".output-app" } } } : {}),
  modules: ["@primevue/nuxt-module", "@nuxtjs/i18n"],
  css: [
    "@fontsource-variable/readex-pro/index.css",
    "@fontsource-variable/source-sans-3/index.css",
    "primeicons/primeicons.css",
    "~/assets/css/main.css",
  ],

  runtimeConfig: {
    public: {
      siteUrl: "https://www.duas.pro",
      // NUXT_PUBLIC_SUPABASE_URL / NUXT_PUBLIC_SUPABASE_ANON_KEY: public API, protected by row level security
      supabaseUrl: "",
      supabaseAnonKey: "",
      // Running inside the app: no footer, no store badges
      app: isApp,
      // NUXT_PUBLIC_APP_STORE_URL / NUXT_PUBLIC_PLAY_STORE_URL; empty = badge shown as "Bald"
      appStoreUrl: "",
      playStoreUrl: "",
      // NUXT_PUBLIC_LEGAL_NAME / NUXT_PUBLIC_LEGAL_ADDRESS (lines separated by ";") for the Impressum
      legalName: "",
      legalAddress: "",
      contactEmail: "hello@kawtharstudio.com",
    },
  },

  app: {
    head: {
      link: [
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/manifest.webmanifest" },
      ],
      // Zooming stays allowed; viewport-fit=cover makes env(safe-area-inset-*) work
      viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
      script: [
        {
          // Before the first paint, so dark mode does not flash. "settings" is the key of the old
          // frontend: regular visitors keep their choice.
          innerHTML:
            'try{var t=JSON.parse(localStorage.getItem("settings")||"{}").theme;if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("app-dark")}catch(e){}',
          tagPosition: "head",
        },
      ],
    },
  },

  primevue: {
    importTheme: { from: "~/theme.ts" },
    // Whitelist: add a component here before using it
    components: { include: ["Button", "InputText", "Drawer", "Menu", "Select", "SelectButton", "ToggleSwitch"] },
  },

  routeRules: {
    // Always the newest one, or a faulty version would stay
    "/service-worker.js": { headers: { "Cache-Control": "no-cache" } },
  },

  i18n: {
    // Every address keeps its language prefix (/de/duas/…), as on the old site
    strategy: "prefix",
    defaultLocale: "de",
    baseUrl: "https://www.duas.pro",
    detectBrowserLanguage: false,
    // German is the source; other languages are added by translating (LangMenu.vue lists them as "Bald")
    locales: [{ code: "de", language: "de-DE", name: "Deutsch", dir: "ltr", file: "de.json" }],
  },
});
