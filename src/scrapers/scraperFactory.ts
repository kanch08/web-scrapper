import { scrapeAmazon } from "./amazonScraper";
import { scrapeWalmart } from "./walmartScraper";

export async function runScraper(type: string, sku: string) {
  if (type === "Amazon") return scrapeAmazon(sku);
  if (type === "Walmart") return scrapeWalmart(sku);

  throw new Error("Unsupported source");
}
