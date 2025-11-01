import { BASE_URL } from "../../lib/api";
import { Post } from "../../model/blog.model";
import { secureAxiosRequestClient } from "../../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
export const storeService = {
  /**
   * Login with username and password
   */
  getList: async (currentPage: number, postsPerPage: number, searchTerm: string, statusFilter: string): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/store/GetList?page=${currentPage}&limit=${postsPerPage}&search=${searchTerm}&status=${statusFilter}`);
  },
  getListManage: async (currentPage: number, postsPerPage: number, searchTerm: string, statusFilter: string): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/store/getlistManage?page=${currentPage}&limit=${postsPerPage}&search=${searchTerm}&status=${statusFilter}`);
  },
  create: async (formData: Post): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/store/create`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: JSON.stringify(formData),
          });
  },
  update: async (formData: Post): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/store/update`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: JSON.stringify(formData),
          });
  },
  delete: async (postId: number): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/store/Delete`, {
            method: "POST",
            data: { Id: postId }
          });
  },
  updatePostStatus: async (postId: number, isActived: boolean): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/store/ChangeStatus`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: {
              Id: postId,
              IsActive: isActived,
            },
          });
  },
};