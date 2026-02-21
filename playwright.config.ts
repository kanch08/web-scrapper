import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    headless: false,
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
  }
});
