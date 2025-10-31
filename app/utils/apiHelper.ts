// "use client";
import axios, { AxiosError, AxiosHeaders, AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { getHmacHeaders } from "./secureAxiosRequest";
import { BASE_URL } from "../lib/api";

const tokenStore = {
  getAccess: () => (typeof window === "undefined" ? null : localStorage.getItem("token")),
  setAccess: (t: string) => { if (typeof window !== "undefined") localStorage.setItem("token", t); },
  getRefresh: () => (typeof window === "undefined" ? null : localStorage.getItem("refreshToken")),
  setRefresh: (t: string) => { if (typeof window !== "undefined") localStorage.setItem("refreshToken", t); },
  getUserId: () =>
    (typeof window === "undefined" ? null : localStorage.getItem("userId")),
  clear: () => { if (typeof window !== "undefined") { localStorage.removeItem("token"); localStorage.removeItem("refreshToken"); localStorage.removeItem("userInfo"); } },
};

let isRefreshing = false;
const queue: { resolve: (v: string)=>void; reject: (e:any)=>void }[] = [];

function enqueue() {
  return new Promise<string>((resolve, reject) => queue.push({ resolve, reject }));
}
function flush(err?: any, token?: string) {
  while (queue.length) {
    const p = queue.shift()!;
    err ? p.reject(err) : p.resolve(token!);
  }
}

// Gọi endpoint refresh của bạn (đang dùng refreshToken trong localStorage)
async function refreshTokens(): Promise<string> {
  const refreshToken = tokenStore.getRefresh();
  const userId = tokenStore.getUserId();
  if (!refreshToken) throw new Error("No refresh token");
  const body = { UserId: userId, RefreshToken: refreshToken };
  const headers = await getHmacHeaders("keycuattsforfree");
  const resp = await axios.post<{ accessToken?: string; SessionKey?: string; refreshToken?: string; RefreshKey?: string }>(
    `${BASE_URL}/api/auth/RefreshToken`,                          // <-- đổi đúng endpoint backend
    body,                             // hoặc { accessToken: tokenStore.getAccess(), refreshToken }
    { headers }
  );

  // Tuỳ backend trả field nào:
  const newAccess = resp.data.accessToken ?? resp.data.SessionKey;
  if (!newAccess) throw new Error("No access token from refresh");

  tokenStore.setAccess(newAccess);
  const newRefresh = resp.data.refreshToken ?? resp.data.RefreshKey;
  if (newRefresh) tokenStore.setRefresh(newRefresh); // rotation

  return newAccess;
}

const api: AxiosInstance = axios.create({
  // baseURL: process.env.NEXT_PUBLIC_API_BASE, // nếu cần
  // withCredentials: true, // CHỈ bật nếu refresh bằng HttpOnly cookie
});

// Request: gắn HMAC + Authorization
api.interceptors.request.use(async (config) => {
  const hmac = await getHmacHeaders("keycuattsforfree");

  // Bảo đảm headers là AxiosHeaders
  const hdrs: AxiosHeaders =
    config.headers instanceof axios.AxiosHeaders
      ? config.headers
      : new axios.AxiosHeaders(config.headers);

  hdrs.set("x-signature", hmac["x-signature"]);
  hdrs.set("x-timestamp", hmac["x-timestamp"]);

  const access = tokenStore.getAccess();
  if (access) hdrs.set("Authorization", `Bearer ${access}`);

  config.headers = hdrs; // gán lại (đúng kiểu)
  return config;
});

// Response: auto refresh 1 lần rồi replay
api.interceptors.response.use(
  (res: AxiosResponse) => res,
  async (error: AxiosError) => {
    const status = error.response?.status;
    const original = error.config as AxiosRequestConfig & { _retry?: boolean };

    if (status === 401 && !original._retry) {
      original._retry = true;

      if (isRefreshing) {
        // đợi refresh hiện tại xong
        const newToken = await enqueue();
        (original.headers ??= {}).Authorization = `Bearer ${newToken}`;
        return api(original);
      }

      try {
        isRefreshing = true;
        const newToken = await refreshTokens();
        flush(undefined, newToken);

        (original.headers ??= {}).Authorization = `Bearer ${newToken}`;
        return api(original);
      } catch (e) {
        flush(e);
        tokenStore.clear();
        if (typeof window !== "undefined") window.location.href = "/login";
        throw e;
      } finally {
        isRefreshing = false;
      }
    }

    if (status === 403 && typeof window !== "undefined") {
      window.location.href = "/forbiden";
    }
    throw error;
  }
);

export default api;
