import { Post } from "../admin/blog/component/types";
import { BASE_URL } from "../lib/api";
import { secureAxiosRequestClient } from "../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
export const uploadService = {
  image: async (file: File): Promise<any> => {
    const uploadFormData = new FormData();
          uploadFormData.append("image", file);
          const response = await secureAxiosRequestClient(`${hostUrl}/api/UploadFile/Image`, {
            method: "POST",
            data: uploadFormData,
          });
    return response;
  },
  file: async (file: File): Promise<any> => {
    const uploadFormData = new FormData();
          uploadFormData.append("image", file);
          const response = await secureAxiosRequestClient(`${hostUrl}/api/UploadFile/Upload`, {
            method: "POST",
            data: uploadFormData,
          });
    return response;
  }
};