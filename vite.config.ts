import { defineConfig } from "vite-plus";

export default defineConfig({
  server: {
    host: true,
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  check: {},
  lint: {},
  fmt: {},
});
