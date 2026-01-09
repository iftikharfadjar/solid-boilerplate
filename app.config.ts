import { defineConfig } from "@solidjs/start/config";
import tailwindcss from "@tailwindcss/vite";

import type { PluginOption } from "vite";
import solidStyled from "unplugin-solid-styled";
/* @ts-ignore */
import pkg from "@vinxi/plugin-mdx";
const { default: mdx } = pkg;

export default defineConfig({
  extensions: ["mdx", "md"],
  vite: {
    plugins: [
      tailwindcss(),
      solidStyled.vite({
        filter: {
          include: "src/**/*.tsx",
          exclude: "node_modules/**/*.{ts,js}",
        },
      }) as PluginOption,
      mdx.withImports({})({
        jsx: true,
        jsxImportSource: "solid-js",
        providerImportSource: "solid-mdx",
      }),
    ],
  },
});
