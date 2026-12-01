import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { countrySchema } from "./lib/country";
import { productSchema } from "./lib/product";

// Data lives outside src/ in data/:
// - data/products/*.yaml: one file per product (file name = id)
// - data/countries.yaml: one entry per country (top-level key = country code)
const products = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./data/products" }),
  schema: productSchema,
});

const countries = defineCollection({
  loader: file("./data/countries.yaml"),
  schema: countrySchema,
});

export const collections = { products, countries };
