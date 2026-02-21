import { chromium, Browser, Page } from "playwright";
import fs from "fs";

export function logError(message: string) {
  fs.appendFileSync("errors.log", message + "\n");
}

export async function createPage(): Promise<{
  browser: Browser;
  page: Page;
}> {
  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  return { browser, page };
}
