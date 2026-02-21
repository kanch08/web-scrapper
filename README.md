# Product Scraper (Amazon & Walmart)

## 📌 Overview

This project is a **web scraper built using TypeScript and Playwright** that extracts product information from **Amazon** and **Walmart** using product SKUs.

The scraper reads SKUs from a JSON file, visits the corresponding product pages, extracts product details, and stores the results in a CSV file.

---

## ✅ Features

- Scrapes products from:
  - Amazon
  - Walmart
- Extracts:
  - Product Title
  - Product Description
  - Price
  - Number of Reviews & Rating
- Saves data into `product_data.csv`
- Logs failures into `errors.log`
- Handles dynamic websites using Playwright
- Modular TypeScript architecture

---

## 🧱 Project Structure

