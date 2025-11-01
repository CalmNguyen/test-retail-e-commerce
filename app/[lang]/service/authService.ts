import { BASE_URL } from "../../lib/api";
import { LoginFormData } from "../../model/auth.model";
import { secureAxiosRequestClient } from "../../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
export const authService = {
  /**
   * Login with username and password
   */
  login: async (formData: LoginFormData): Promise<any> => {
    return await secureAxiosRequestClient(`${hostUrl}/api/auth/login`, {
        method: "POST",
        data: {
          Account: formData.username,
          Password: formData.password,
        },
      });
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    try {
      await secureAxiosRequestClient(`${hostUrl}/api/auth/logout`, {
        method: "POST",
      });
      localStorage.removeItem("token");
    } catch (error) {
      console.warn("Logout failed:", error);
    }
  },

  /**
   * Get currently logged in user info
   */
  getSession: async () => {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("No token found");

    return await secureAxiosRequestClient(`${hostUrl}/api/auth/GetSession`, {
      method: "POST",
    });
  },
};