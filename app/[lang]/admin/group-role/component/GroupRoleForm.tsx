"use client";
import { GroupRole } from "@/app/model/groupRole.mode";
import * as React from "react";

interface GroupRoleFormProps {
  formData: GroupRole;
  modalType: "create" | "edit";
  onFormDataChange: (data: Partial<GroupRole>) => void;
  onSubmit: () => void;
  onCancel: () => void;
}
// const SummaryEditor = dynamic(() => import("./TiptapSummaryEditor"), {
//   ssr: false,
// });

export function GroupRoleForm({
  formData,
  modalType,
  onFormDataChange,
  onSubmit,
  onCancel
}: GroupRoleFormProps) {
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
            Tên nhóm quyền
          </label>
          <input
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Người dùng"
            value={formData.GroupRoleName}
            onInput={(event) => onFormDataChange({ GroupRoleName: (event.target as HTMLInputElement).value })}
          />
        </div>
        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700">
            Mô tả thêm
          </label>
          <input
            className="px-3 py-2.5 w-full text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Nhóm quyền cho người dùng"
            value={formData.Description}
            onInput={(event) => onFormDataChange({ Description: (event.target as HTMLInputElement).value })}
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
