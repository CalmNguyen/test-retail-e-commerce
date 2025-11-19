// lib/productApi.ts
import { BrandDto, CategoryDto, PagedResult, ProductCreateUpdateDto, ProductDetailDto, ProductListItemDto } from "@/app/model/product.model";
import apiClient from "./apiClient";

export interface ProductQuery {
  page?: number;
  pageSize?: number;
  keyword?: string;
  categoryId?: string;
  brandId?: string;
  status?: string;
}

export const productApi = {
  getList: async (params: ProductQuery) => {
    const res = await apiClient.get<PagedResult<ProductListItemDto>>(
      "/api/products",
      { params }
    );
    return res.data;
  },

  getById: async (id: string) => {
    const res = await apiClient.get<ProductDetailDto>(`/api/products/${id}`);
    return res.data;
  },

  create: async (payload: ProductCreateUpdateDto) => {
    const res = await apiClient.post<ProductDetailDto>("/api/products", payload);
    return res.data;
  },

  update: async (id: string, payload: ProductCreateUpdateDto) => {
    const res = await apiClient.put<ProductDetailDto>(
      `/api/products/${id}`,
      payload
    );
    return res.data;
  },

  delete: async (id: string) => {
    await apiClient.delete(`/api/products/${id}`);
  },

  getCategories: async () => {
    const res = await apiClient.get<CategoryDto[]>("/api/categories");
    return res.data;
  },

  getBrands: async () => {
    const res = await apiClient.get<BrandDto[]>("/api/brands");
    return res.data;
  },
};
