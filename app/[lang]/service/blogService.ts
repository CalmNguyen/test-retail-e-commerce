import { BASE_URL } from "../../lib/api";
import { Post } from "../../model/blog.model";
import { secureAxiosRequestClient } from "../../utils/secureAxiosRequest.client";
import { secureAxiosRequestServer } from "../../utils/secureAxiosRequest.server";
const hostUrl = BASE_URL
export const blogService = {
  /**
   * Login with username and password
   */
  // getListSSR: async (currentPage: number, postsPerPage: number, searchTerm: string, statusFilter: string): Promise<any> => {
  //   return await secureAxiosRequestServer(`${hostUrl}/api/blogs/GetList?page=${currentPage}&limit=${postsPerPage}&search=${searchTerm}&status=${statusFilter}`);
  // },
  getListManage: async (currentPage: number, postsPerPage: number, searchTerm: string, statusFilter: string): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/blogs/getlistManage?page=${currentPage}&limit=${postsPerPage}&search=${searchTerm}&status=${statusFilter}`);
  },
  create: async (formData: Post): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/blogs/create`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: JSON.stringify(formData),
          });
  },
  update: async (formData: Post): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/blogs/update`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: JSON.stringify(formData),
          });
  },
  delete: async (postId: number): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/Blogs/Delete`, {
            method: "POST",
            data: { Id: postId }
          });
  },
  updatePostStatus: async (postId: number, isActived: boolean): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/blogs/ChangeStatus`, {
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