import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "uebung/vanilla.html",
        "uebung/react.html",
        "uebung/shadow.html",
        "loesung/vanilla.html",
        "loesung/react.html",
        "loesung/shadow.html",
        "introduction/introduction.html",
      ].map((file) => resolve(import.meta.dirname, file)),
    },
  },
});
