import { toast } from "react-toastify";
import { BASE_URL } from "../../lib/api";
import { secureAxiosRequestClient } from "../../utils/secureAxiosRequest.client";
const hostUrl = BASE_URL
const MAX_IMAGE_SIZE_MB = 2; // Giới hạn 2MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
type FileDetailCMS = {
    FileUrl: string;
    FileName: string;
    Length: number;
    FileType: string;
};

type UploadFileResponseCMS = {
    Data: FileDetailCMS[];
    ID: number;        // 1 = SUCCESS
    Message: string;
};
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
    images: async (files: File[]): Promise<any[]> => {
        const invalid = files.find(f => !ALLOWED_IMAGE_TYPES.includes(f.type) || f.size > MAX_IMAGE_SIZE_MB * 1024 * 1024);
        if (invalid) {
            if (!ALLOWED_IMAGE_TYPES.includes(invalid.type)) {
                toast.error(`"${invalid.name}" không hợp lệ. Chỉ hỗ trợ JPG, PNG, WEBP.`);
            } else {
                toast.error(`"${invalid.name}" vượt quá ${MAX_IMAGE_SIZE_MB}MB.`);
            }
            throw new Error("Batch chứa file không hợp lệ.");
        }

        const fd = new FormData();
        files.forEach(f => fd.append("image", f, f.name)); // cùng key "image"

        const res = await secureAxiosRequestClient(`${hostUrl}/api/UploadFile/Image`, {
            method: "POST",
            data: fd,
            // headers: { "Content-Type": "multipart/form-data" } // axios sẽ tự set khi dùng FormData
        });

        return res.data.Data;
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