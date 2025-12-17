import { defineQuery } from "next-sanity";

export const productsQuery = defineQuery(`*[_type == "product"] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  sku,
  mainImage {
    asset-> {
      _id,
      url
    },
    hotspot,
    crop
  },
  images[] {
    asset-> {
      _id,
      url
    },
    hotspot,
    crop
  },
  categories[]->{title},
  description,
  certifications
}`);

export const productSlugQuery = defineQuery(`*[_type == "product" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  sku,
  mainImage {
    asset-> {
      _id,
      url
    },
    hotspot,
    crop
  },
  images[] {
    asset-> {
      _id,
      url
    },
    hotspot,
    crop
  },
  categories[]->{title, "slug": slug.current},
  description,
  specifications,
  features,
  certifications,
  seo,
  "relatedProducts": *[
    _type == "product" && 
    ^.categories[0]->slug.current in categories[]->slug.current &&
    _id != ^._id
  ][0...4] {
    _id,
    title,
    "slug": slug.current,
    sku,
    mainImage {
      asset-> { url },
      hotspot,
      crop
    },
    categories[]->{title},
    description,
    certifications
  }
}`);

export const recommendedProductsQuery = defineQuery(`*[_type == "product"][0...6] {
  _id,
  title,
  "slug": slug.current,
  sku,
  mainImage {
    asset-> { _id, url },
    hotspot,
    crop
  },
  images[] {
    asset-> { _id, url },
    hotspot,
    crop
  },
  categories[]->{title},
  description,
  certifications
}`);

export const productPathsQuery = defineQuery(`*[_type == "product" && defined(slug.current)][]{
  "slug": slug.current
}`);

export const categoriesQuery = defineQuery(`*[_type == "category"] | order(title asc) {
  title,
  "slug": slug.current
}`);

export const categoryBySlugQuery = defineQuery(`*[_type == "category" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  description,
  seo
}`);
