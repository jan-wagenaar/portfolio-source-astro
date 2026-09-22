// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import obfuscatorPlugin from "vite-plugin-javascript-obfuscator";

import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

import mdx from "@astrojs/mdx";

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
          // Both thresholds at 1 combine to make javascript-obfuscator@4.2.2+ ~9x slower than 4.1.x on this file; keep below 1
          controlFlowFlatteningThreshold: 0.75,
          stringArray: true,
          stringArrayEncoding: ["rc4"],
          stringArrayThreshold: 0.75,
          splitStrings: true,
          splitStringsChunkLength: 5,
          selfDefending: process.env.NODE_ENV === "production",
          debugProtection: process.env.NODE_ENV === "production",
        },
      }),
    ],
  },
  integrations: [icon(), mdx()],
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
});
