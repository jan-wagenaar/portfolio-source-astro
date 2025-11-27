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
          controlFlowFlatteningThreshold: 1,
          stringArray: true,
          stringArrayEncoding: ["rc4"],
          stringArrayThreshold: 1,
          splitStrings: true,
          splitStringsChunkLength: 5,
          selfDefending: process.env.NODE_ENV === "production",
          debugProtection: process.env.NODE_ENV === "production",
        },
      }),
    ],
  },
  integrations: [icon(), mdx()],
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
