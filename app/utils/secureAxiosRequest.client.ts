// "use client";

// import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
// import https from "https";
// import { getHmacHeaders } from "./secureAxiosRequest";

// export async function secureAxiosRequestClient<T = any>(
//   url: string,
//   config: AxiosRequestConfig = {}
// ): Promise<AxiosResponse<T>> {
//   const hmacHeaders = await getHmacHeaders("keycuattsforfree");
//   const token = localStorage.getItem("token") || "";

//   const headers = {
//     ...config.headers,
//     "x-signature": hmacHeaders["x-signature"],
//     "x-timestamp": hmacHeaders["x-timestamp"],
//     Authorization: `Bearer ${token}`,
//   };

//   const agent = new https.Agent({ rejectUnauthorized: false });

//   try {
//     return await axios({
//       ...config,
//       url,
//       httpsAgent: agent,
//       headers,
//     });
//   } catch (error: any) {
//     const status = error.response?.status;
//     if (status === 401) {
//       const refreshToken = localStorage.getItem("refreshToken") || "";
//       console.warn("Unauthorized — redirecting to login...");
//       localStorage.removeItem("token");
//       window.location.href = "/login";
//     }
//     if (status === 403) {
//       window.location.href = "/forbiden";
//     }
//     throw error;
//   }
// }
// "use client";
import { AxiosRequestConfig, AxiosResponse } from "axios";
import api from "./apiHelper";

export async function secureAxiosRequestClient<T = any>(
  url: string,
  config: AxiosRequestConfig = {}
): Promise<AxiosResponse<T>> {
  return api.request<T>({ url, ...config });
}
