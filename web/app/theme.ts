import { definePreset } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";

/**
 * "Türkisglasur": black script under turquoise glaze. Colours for PrimeVue components; the page's own
 * tokens are in assets/css/base.css. Keep both in step.
 */
const DuasPro = definePreset(Aura, {
  semantic: {
    primary: {
      50: "#eafaf8",
      100: "#cdf3ef",
      200: "#9be6e0",
      300: "#5fd5ce",
      400: "#2cc4bd",
      500: "#12a9a5",
      600: "#0b8785",
      700: "#0a6a6a",
      800: "#0b5254",
      900: "#0a3e42",
      950: "#06262b",
    },
    colorScheme: {
      light: {
        primary: {
          color: "#06262b",
          contrastColor: "#ffffff",
          hoverColor: "{primary.900}",
          activeColor: "{primary.800}",
        },
      },
      dark: {
        primary: {
          color: "{primary.400}",
          contrastColor: "#06262b",
          hoverColor: "{primary.300}",
          activeColor: "{primary.200}",
        },
        surface: {
          0: "#ffffff",
          50: "#eef5f5",
          100: "#d9e6e6",
          200: "#b7caca",
          300: "#93abac",
          400: "#6f8a8c",
          500: "#4f6a6d",
          600: "#365054",
          700: "#213b40",
          800: "#142c31",
          900: "#0c2126",
          950: "#07171b",
        },
      },
    },
  },
});

export default {
  preset: DuasPro,
  options: { darkModeSelector: ".app-dark" },
};
