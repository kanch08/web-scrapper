import { Page } from "playwright";

export async function handleCaptcha(page: Page) {
  if (await page.locator("text=Enter the characters").isVisible()) {
    console.log("Captcha detected — manual solve required.");
    await page.pause();
  }
}
