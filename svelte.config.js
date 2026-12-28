import adapter from "@sveltejs/adapter-vercel";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  // Consult https://kit.svelte.dev/docs/integrations#preprocessors
  // for more information about preprocessors
  preprocess: vitePreprocess(),

  kit: {
    // Render next to the Supabase database (eu-central-1, Frankfurt): the default
    // region (iad1, US) adds a transatlantic round trip to every query.
    adapter: adapter({ regions: ["fra1"], runtime: "nodejs24.x" }),
  },
};

export default config;
