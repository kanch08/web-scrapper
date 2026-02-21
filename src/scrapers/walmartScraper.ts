import { createPage } from "../config/browser";
import { Product } from "../types/Product";

export async function scrapeWalmart(SKU: string): Promise<Product | null> {
  const { browser, page } = await createPage();

  try {
    await page.goto(
      `https://www.walmart.com/ip/${SKU}`,
      { waitUntil: "domcontentloaded" }
    );

    await page.waitForSelector("h1");

    const title = await page.locator("h1").innerText();

    const price = await page
      .locator('[itemprop="price"]')
      .first()
      .innerText();

    const description = await page
      .locator('[data-testid="product-description"]')
      .innerText();

    const reviews = await page
      .locator('[data-testid="reviews-and-ratings"]')
      .innerText();

    return {
      SKU,
      Source: "Walmart",
      Title: title,
      Description: description,
      Price: price,
      Reviews: reviews
    };
  } finally {
    await browser.close();
  }
}
