import { createPage } from "../config/browser";
import { Product } from "../types/Product";
import { handleCaptcha } from "../utils/captchaHandler";

export async function scrapeAmazon(SKU: string): Promise<Product | null> {
  const { browser, page } = await createPage();

  try {
    await page.goto(`https://www.amazon.com/dp/${SKU}`, {
      waitUntil: "domcontentloaded"
    });

    await handleCaptcha(page);

    await page.waitForSelector("#productTitle");

    const title = await page.locator("#productTitle").innerText();

    const price = await page
      .locator(".a-price .a-offscreen")
      .first()
      .innerText();

    const description = await page
      .locator("#feature-bullets")
      .innerText();

    const reviews = await page
      .locator("#acrCustomerReviewText")
      .innerText();

    return {
      SKU,
      Source: "Amazon",
      Title: title,
      Description: description,
      Price: price,
      Reviews: reviews
    };
  } catch (err) {
    throw err;
  } finally {
    await browser.close();
  }
}
