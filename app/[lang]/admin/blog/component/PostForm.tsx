"use client";
import * as React from "react";
import { Post } from "@/app/model/blog.model";
import Editor from "./TiptapSummaryEditor";
import FaqsEditor from "./FaqsEditor";
import BlogClient from "@/app/[lang]/blogs/[slug]/BlogClient";

interface PostFormProps {
  formData: Post;
  modalType: "create" | "edit";
  uploadingImage: boolean;
  onFormDataChange: (data: Partial<Post>) => void;
  onSubmit: () => void;
  onCancel: () => void;
  onImageUpload: (file: File) => void;
  onImageRemove: () => void;
}
export function PostForm({
  formData,
  modalType,
  uploadingImage,
  onFormDataChange,
  onSubmit,
  onCancel,
  onImageUpload,
  onImageRemove
}: PostFormProps) {
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

  const handleTitleChange = (title: string) => {
    const updates: Partial<Post> = { Title: title };
    // if (!formData.Slug || modalType === "create") {
    //   updates.Slug = generateSlug(title);
    // }
    onFormDataChange(updates);
  };
  const [isOpenPreview, setIsOpenPreview] = React.useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="grid gap-4 text-gray-700">
        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Tiêu đề bài viết *
          </label>
          <input
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            required
            value={formData.Title}
            onInput={(event) => handleTitleChange((event.target as HTMLInputElement).value)}
          />
        </div>
        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Ngôn ngữ *
          </label>

          <select
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            value={formData.Language}
            onChange={(e) =>
              onFormDataChange({
                ...formData,
                Language: e.target.value as "vi" | "en",
              })
            }
          >
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Đường dẫn (Slug) *
          </label>
          <input
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            required
            value={formData.Slug}
            onInput={(event) => onFormDataChange({ Slug: (event.target as HTMLInputElement).value })}
          />
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Tóm tắt
          </label>
          <textarea
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.Summary}
            rows={2}
            onInput={(event) => onFormDataChange({ Summary: (event.target as HTMLTextAreaElement).value })}
          />
          {/* <SummaryEditor
            value={formData.summary}
            onChange={(summary) => onFormDataChange({ summary })}
          /> */}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">
              Content
            </label>
            <button
              className="px-4 py-2.5 text-sm text-gray-700 bg-white rounded-md border border-gray-300 border-solid transition-all cursor-pointer duration-[0.2s] hover:bg-gray-50"
              type="button"
              onClick={() => {
                setIsOpenPreview(!isOpenPreview)
              }}
            >
              Xem trước nội dung bài viết
            </button>
          </div>
          <div>
            {
              isOpenPreview && (
                <BlogClient blog={formData} lang="vi" />
              )
            }
          </div>

          {/* <textarea
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.Content}
            rows={7}
            onInput={(event) => onFormDataChange({ Content: (event.target as HTMLTextAreaElement).value })}
          /> */}
          <Editor
            content={formData.Content}
            setContent={(value) => onFormDataChange({ Content: value })}
          />
          {/* <SummaryEditor
            value={formData.summary}
            onChange={(summary) => onFormDataChange({ summary })}
          /> */}
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700 mt-8">
            Ảnh đại diện
          </label>
          <div className="flex gap-3 items-start">
            <input
              type="file"
              accept="image/*"
              className="flex-1 px-3 py-2.5 text-sm bg-white rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  onImageUpload(file);
                }
              }}
            />
            {uploadingImage && (
              <div className="px-0 py-2.5 text-xs text-gray-500">
                Đang tải...
              </div>
            )}
          </div>
          {formData.Thumbnail && (
            <div className="flex gap-3 items-center mt-2">
              <img
                alt="Preview"
                className="object-cover w-20 h-20 rounded-md border border-solid border-slate-200"
                src={formData.Thumbnail}
              />
              <button
                type="button"
                className="px-2 py-1 text-xs text-white bg-red-500 rounded cursor-pointer border-[none] hover:bg-red-600"
                onClick={onImageRemove}
              >
                Xóa ảnh
              </button>
            </div>
          )}
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Thời gian đọc
          </label>
          <input
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="VD: 5 phút"
            value={formData.ReadTime}
            onInput={(event) => onFormDataChange({ ReadTime: (event.target as HTMLInputElement).value })}
          />
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Tiêu đề SEO (Meta Title, tối đa 60 ký tự)
          </label>
          <input
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            value={formData.MetaTitle}
            maxLength={60}
            onInput={(event) => onFormDataChange({ MetaTitle: (event.target as HTMLInputElement).value })}
          />
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Mô tả SEO (Meta Description, tối đa 155 ký tự)
          </label>
          <textarea
            maxLength={155}
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.MetaDescription}
            rows={2}
            onInput={(event) => onFormDataChange({ MetaDescription: (event.target as HTMLTextAreaElement).value })}
          />
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Tags (phân cách bằng dấu phẩy)
          </label>
          <input
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="VD: công nghệ, lập trình, javascript"
            value={formData.Tags}
            onInput={(event) => onFormDataChange({ Tags: (event.target as HTMLInputElement).value })}
          />
        </div>

        {/* <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Trạng thái
          </label>
          <select
            className="px-3 py-2.5 w-full text-sm bg-white rounded-md border border-gray-300 border-solid cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.status}
            onChange={(event) => onFormDataChange({ status: event.target.value as PostFormData['status'] })}
          >
            <option value="draft">Nháp</option>
            <option value="published">Xuất bản</option>
            <option value="archived">Lưu trữ</option>
          </select>
        </div> */}
        {/* ===== FAQs block (mới) ===== */}
        <div className="mt-4">
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            FAQs
          </label>
          <FaqsEditor
            value={formData.FaqsJson}
            onChange={(json) => onFormDataChange({ FaqsJson: json })}
          />
        </div>
      </div>

      <div className="flex gap-3 justify-end mt-6">
        <button
          className="px-4 py-2.5 text-sm text-gray-700 bg-white rounded-md border border-gray-300 border-solid transition-all cursor-pointer duration-[0.2s] hover:bg-gray-50"
          type="button"
          onClick={onCancel}
        >
          Hủy
        </button>
        <button
          className="px-4 py-2.5 text-sm text-white bg-blue-500 rounded-md transition-all cursor-pointer border-[none] duration-[0.2s] hover:bg-blue-600"
          type="submit"
        >
          {modalType === "create" ? "Tạo bài viết" : "Cập nhật"}
        </button>
      </div>
    </form>
  );
}
