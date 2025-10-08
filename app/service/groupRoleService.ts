import { GroupRole } from "../admin/group-role/component/types";
import { BASE_URL } from "../lib/api";
import { secureAxiosRequestClient } from "../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
export const groupRoleService = {
  /**
   * Login with username and password
   */
  getList: async (currentPage: number, postsPerPage: number): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/grouprole/getlistManage?page=${currentPage}&limit=${postsPerPage}`);
  },
  create: async (formData: GroupRole): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/grouprole/create`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: JSON.stringify(formData),
          });
  },
  update: async (formData: GroupRole): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/grouprole/update`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: JSON.stringify(formData),
          });
  },
  delete: async (id: number): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/grouprole/Delete`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: { Id: id },
          });
  },
};