import fs from "fs";
import { runScraper } from "./scrapers/scraperFactory";
import { writeProducts } from "./utils/csvWriter";
import { logError } from "./utils/logger";

async function main() {
  const raw = fs.readFileSync("src/data/skus.json", "utf-8");
  const data = JSON.parse(raw);

  const results = [];

  for (const item of data.skus) {
    try {
      console.log(`Scraping ${item.Type}: ${item.SKU}`);

      const product = await runScraper(item.Type, item.SKU);

      if (product) results.push(product);
    } catch (err: any) {
      logError(`${item.SKU} - ${err.message}`);
    }
  }

  await writeProducts(results);
}

main();
