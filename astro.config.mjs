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
      obfuscatorPlugin({
        include: ["src/lib/obfuscate/*.ts"],
        options: {
          advertisement: false,
          stringArray: true,
          stringArrayEncoding: ["rc4"],
          stringArrayThreshold: 1,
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
