import { BASE_URL } from "../../lib/api";
import { secureAxiosRequestClient } from "../../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
export const commonService = {
  /**
   * Login with username and password
   */
  getList: async (): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/common/GetListGroupRole`);
  }
};