import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import https from "https";

export function getHmacHeaders(secretKey: string) {
    const timestamp = Math.floor(Date.now() / 1000); // unix timestamp
    const raw = `${timestamp}:${secretKey}`;
    const encoder = new TextEncoder();
    const data = encoder.encode(raw);

    // SHA256 hashing in browser (substitute if you're using Node.js)
    return crypto.subtle.digest("SHA-256", data).then((hashBuffer) => {
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

        return {
            "x-signature": hashHex,
            "x-timestamp": timestamp.toString(),
        };
    });
}
// export async function secureAxiosRequest<T = any>(url: string, config: AxiosRequestConfig = {}): Promise<AxiosResponse<T>> {
//     const hmacHeaders = await getHmacHeaders("keycuattsforfree");

//     // Gộp headers từ config và HMAC
//     const headers = {
//         ...config.headers,
//         "x-signature": hmacHeaders["x-signature"],
//         "x-timestamp": hmacHeaders["x-timestamp"],
//     };
//     const agent = new https.Agent({
//         rejectUnauthorized: false, // Bỏ qua kiểm tra SSL
//     });

//     try {
//         const response = await axios({
//             ...config,
//             url,
//             httpsAgent: agent,
//             headers,
//         });

//         return response;
//     } catch (error: any) {
//         // if (error.response?.status === 401) {
//         //     window.location.href = "/unauthorized";
//         // } else {
//         //     console.error("Request failed", error);
//         // }
//         console.log(error);
//         throw error;
//     }
// }
// export async function secureAxiosRequest<T = any>(
//   url: string,
//   config: AxiosRequestConfig = {}
// ): Promise<AxiosResponse<T>> {
//   const hmacHeaders = await getHmacHeaders("keycuattsforfree");
//   const token = localStorage.getItem("token") || "";
//   const headers = {
//     ...config.headers,
//     "x-signature": hmacHeaders["x-signature"],
//     "x-timestamp": hmacHeaders["x-timestamp"],
//     "Authorization": `Bearer ${token}`,
//   };

//   const agent = new https.Agent({ rejectUnauthorized: false });

//   try {
//     const response = await axios({
//       ...config,
//       url,
//       httpsAgent: agent,
//       headers,
//     });

//     return response;
//   } catch (error: any) {
//     const status = error.response?.status;

//     if (status === 401) {
//       console.warn("Unauthorized — redirecting to login...");
//       localStorage.removeItem("token"); // clear invalid token

//       // 👇 For browser redirect
//       if (typeof window !== "undefined") {
//         window.location.href = "/login";
//       }
//     } else {
//       console.error("Request failed:", error);
//     }

//     throw error;
//   }
// }

// secureAxiosRequest.ts
// export const secureAxiosRequest =
//   typeof window === "undefined"
//     ? (await import("./secureAxiosRequest.server")).secureAxiosRequestServer
//     : (await import("./secureAxiosRequest.client")).secureAxiosRequest;
