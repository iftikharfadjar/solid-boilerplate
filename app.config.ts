import { defineConfig } from "@solidjs/start/config";
import tailwindcss from "@tailwindcss/vite";
// import mdx from "@mdx-js/rollup";
// import remarkGfm from "remark-gfm";
import type { PluginOption } from "vite";
import solidStyled from "unplugin-solid-styled";

export default defineConfig({
  ssr: true,
  vite: {
    plugins: [
      tailwindcss(),
      solidStyled.vite({
        filter: {
          include: "src/**/*.tsx",
          exclude: "node_modules/**/*.{ts,js}",
        },
      }) as PluginOption,
    ],
  },
});
