import { BASE_URL } from "../lib/api";
import { GroupRole } from "../model/groupRole.mode";
import { PermissionResponse } from "../model/permission.model";
import { secureAxiosRequestClient } from "../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
export const permissionService = {
  /**
   * Login with username and password
   */
  getListRoleGroupRole: async (groupRoleId: number): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/Permission/GetListRoleGroupRole?groupRoleId=${groupRoleId}`);
  },
  updateRoleGroupRole: async (formData: PermissionResponse[]): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/Permission/UpdateRoleGroupRole`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            data: JSON.stringify(formData),
          });
  },
};