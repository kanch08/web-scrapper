import { chromium, Browser, Page } from "playwright";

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
