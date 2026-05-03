/**
 * 产品相关类型定义
 */

export interface ProductSpecification {
  _key?: string;
  label: string;
  value: string;
}

export interface ProductImage {
  asset: {
    _ref: string;
    _type: 'reference';
  };
  alt?: string;
}

export interface ProductCategory {
  _ref?: string;
  _type?: 'reference';
  title?: string;
  slug?: string;
}

export interface ProductData {
  title: string; // Changed 'name' to 'title'
  slug: { _type: 'slug'; current: string } | string; // Allow both for compatibility, but prefer object
  sku?: string;
  shortDescription?: string;
  description?: string;
  categoryId?: string;
  categories?: ProductCategory[];
  mainImage?: ProductImage;
  images?: Array<ProductImage & { _key?: string }>;
  features?: string[];
  specifications?: ProductSpecification[];
  certifications?: string[];
  seo?: {
    seoTitle?: string; // Schema field name
    seoDescription?: string; // Schema field name
    metaTitle?: string;
    metaDescription?: string;

    keywords?: string[];
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    canonicalUrl?: string;
    robotsMeta?: string;
    schemaType?: string;
  };
}

export interface ProductUpdateData extends Partial<ProductData> {
  // 允许所有字段都是可选的
}

export interface Product extends ProductData {
  _id: string;
  _type: 'product';
  _createdAt: string;
  _updatedAt: string;
  relatedProducts?: Product[];
}
