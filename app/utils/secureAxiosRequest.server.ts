import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import https from "https";
import { cookies } from "next/headers";
import { getHmacHeaders } from "./secureAxiosRequest";
import { redirect } from "next/navigation";

export async function secureAxiosRequestServer<T = any>(
  url: string,
  config: AxiosRequestConfig = {}
): Promise<AxiosResponse<T>> {
  const hmacHeaders = await getHmacHeaders("keycuattsforfree");
  // const token = (await cookies()).get("token")?.value || "";
  const token : string = "";
  const headers = {
    ...config.headers,
    "x-signature": hmacHeaders["x-signature"],
    "x-timestamp": hmacHeaders["x-timestamp"],
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  const agent = new https.Agent({ rejectUnauthorized: false });

  try {
    const response = await axios({
      ...config,
      url,
      httpsAgent: agent,
      headers: {
        ...headers,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });

    return response;
  } catch (error: any) {
    const status = error.response?.status;

    if (status === 401) {
      console.warn("Unauthorized — redirecting to login...");
      redirect("/login"); // ✅ Cách redirect đúng khi chạy trong server
    }

    throw error; // Đừng quên throw lại để component có thể catch
    }
}