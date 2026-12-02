import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { merchantSchema, networkSchema } from "./lib/affiliate";
import { countrySchema } from "./lib/country";
import { operatorSchema } from "./lib/operator";
import { productSchema } from "./lib/product";

// Data lives outside src/ in data/:
// - data/products/*.yaml: one file per product (file name = id)
// - data/countries.yaml: one entry per country (top-level key = country code)
// - data/affiliate-networks.yaml, data/affiliate-merchants.yaml: affiliate setup
// - data/operator.yaml: site operator for the legal pages
const products = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./data/products" }),
  schema: productSchema,
});

const countries = defineCollection({
  loader: file("./data/countries.yaml"),
  schema: countrySchema,
});

const affiliateNetworks = defineCollection({
  loader: file("./data/affiliate-networks.yaml"),
  schema: networkSchema,
});

const affiliateMerchants = defineCollection({
  loader: file("./data/affiliate-merchants.yaml"),
  schema: merchantSchema,
});

const operator = defineCollection({
  loader: file("./data/operator.yaml"),
  schema: operatorSchema,
});

export const collections = { products, countries, affiliateNetworks, affiliateMerchants, operator };
