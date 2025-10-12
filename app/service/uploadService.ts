import { toast } from "react-toastify";
import { BASE_URL } from "../lib/api";
import { secureAxiosRequestClient } from "../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
const MAX_IMAGE_SIZE_MB = 2; // Giới hạn 2MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const uploadService = {
    image: async (file: File): Promise<any> => {
        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            let messageError = "Chỉ hỗ trợ định dạng JPG, PNG hoặc WEBP."
            toast.error(messageError);
            throw new Error(messageError);
        }
        if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
            let messageError = `Ảnh vượt quá ${MAX_IMAGE_SIZE_MB}MB. Vui lòng chọn ảnh nhỏ hơn.`
            toast.error(messageError);
            throw new Error(messageError);
        }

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