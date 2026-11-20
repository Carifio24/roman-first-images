import { aliases, mdi } from "vuetify/iconsets/mdi";
import { createVuetify } from "vuetify";

// For test use. Do not include createVuetify()
// see https://next.vuetifyjs.com/en/features/treeshaking/
//import * as components from 'vuetify/components';
//import * as directives from 'vuetify/directives';

// Translations provided by Vuetify
import { en } from "vuetify/locale";

// Styles
import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

// theme Specific Colors
export const THEME_COLORS = {
  "color-purple": "#583671",
  "color-highlight": "#C4A447",
  
  "color-off-white": "#F5F5F5", 
  "color-tone-gray-1": "#DcE0E3",
  "color-tone-gray-2": "#6a6E6E",
  "color-tone-gray-3": "#313333", 
  "color-tone-gray-4": "#1F2121",
  
  "color-tone-light": "#00BABC", 
  "color-tone": "#058B8C", 
  
  "color-tone-1": "#D9F7F6",
  "color-tone-2": "#B1F2EF",
  "color-tone-3": "#009FA1",
  "color-tone-4": "#12726D",
  "color-tone-5": "#0C4A47",
  "color-tone-6": "#062E2C",
  "color-tone-7": "#021A18",
} as const;

export default createVuetify({
  // Icon Fonts
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: {
      mdi,
    },
  },
  locale: {
    locale: "en",
    fallback: "en",
    messages: { en },
  },
  theme: {
    defaultTheme: "custom",
    themes: {
      custom: {
        dark: true,
        colors: {
          
          primary: THEME_COLORS["color-tone"],
          secondary: THEME_COLORS["color-tone-light"],

          // Main "v-application" background color
          background: THEME_COLORS["color-tone-gray-4"],
          surface: THEME_COLORS["color-tone-gray-4"],

          "on-surface": THEME_COLORS["color-off-white"],
          "on-background": THEME_COLORS["color-off-white"],
          "on-primary": THEME_COLORS["color-off-white"],
        
        
          "surface-light": THEME_COLORS["color-tone-gray-3"],
          "surface-variant": THEME_COLORS["color-tone-gray-4"],
          "on-surface-variant": THEME_COLORS["color-off-white"],
          
          highlight: THEME_COLORS["color-highlight"],
          ...THEME_COLORS,
        },
      },
    },
  },
});

// Export for test.
//export { components, directives };
