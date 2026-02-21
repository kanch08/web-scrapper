import { createObjectCsvWriter } from "csv-writer";
import { Product } from "../types/Product";

const csvWriter = createObjectCsvWriter({
  path: "product_data.csv",
  header: [
    { id: "SKU", title: "SKU" },
    { id: "Source", title: "Source" },
    { id: "Title", title: "Title" },
    { id: "Description", title: "Description" },
    { id: "Price", title: "Price" },
    { id: "Reviews", title: "Number of Reviews and rating" }
  ],
  append: true
});

export async function writeProducts(data: Product[]) {
  await csvWriter.writeRecords(data);
}
