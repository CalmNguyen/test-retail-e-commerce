// types/product.ts

export interface ProductListItemDto {
  Id: string;
  Name: string;
  CategoryName?: string | null;
  BrandName?: string | null;
  BasePrice: number;
  Status: string;
}

export interface PagedResult<T> {
  Items: T[];
  TotalItems: number;
  Page: number;
  PageSize: number;
}

export interface ProductDetailDto {
  Id: string;
  Name: string;
  Slug: string;
  Description?: string | null;
  CategoryId: string;
  BrandId?: string | null;
  BasePrice: number;
  Status: string;
  ExtraAttributes?: Record<string, string> | null;
  Variants: ProductVariantDto[];
  ImageUrls: string[];
  RowVersion: string; // base64
}

export interface ProductVariantDto {
  Id?: string;
  Sku: string;
  Color?: string | null;
  Size?: string | null;
  Price: number;
  StockQuantity: number;
  IsDefault: boolean;
}

export interface ProductCreateUpdateDto {
  Name: string;
  Description?: string | null;
  CategoryId: string;
  BrandId?: string | null;
  BasePrice: number;
  Status: string;
  ExtraAttributes?: Record<string, string> | null;
  Variants: ProductVariantDto[];
  ImageUrls: string[];
  RowVersion?: string | null;
}

export interface CategoryDto {
  Id: string;
  Name: string;
  ParentId?: string | null;
}

export interface BrandDto {
  Id: string;
  Name: string;
}
