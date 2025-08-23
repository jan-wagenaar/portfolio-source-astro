// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import obfuscatorPlugin from "vite-plugin-javascript-obfuscator";

import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://www.janwagenaar.nl",
  vite: {
    plugins: [
      tailwindcss(),
      // Keep obfuscatorPlugin at the end of the array
      obfuscatorPlugin({
        include: ["src/lib/obfuscate/*.ts"],
        options: {
          controlFlowFlattening: true,
          controlFlowFlatteningThreshold: 1,
          stringArray: true,
          stringArrayEncoding: ["rc4"],
          // forceTransformStrings: ["'redacted@example.invalid'"],
          stringArrayThreshold: 1,
          splitStrings: true,
          splitStringsChunkLength: 5,
          selfDefending: true,
          debugProtection: true,
        },
      }),
    ],
  },
  integrations: [icon()],
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Montserrat",
        cssVariable: "--font-montserrat",

        weights: [400, 500, 600, 700],
        styles: ["normal"],
        subsets: ["latin"],
      },
    ],
  },
});
