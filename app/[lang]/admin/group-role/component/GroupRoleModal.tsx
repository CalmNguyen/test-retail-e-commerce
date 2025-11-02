"use client";
import * as React from "react";
import { GroupRoleForm } from "./GroupRoleForm";
import { GroupRole } from "@/app/model/groupRole.mode";

interface GroupRoleModalProps {
  isOpen: boolean;
  modalType: "create" | "edit";
  formData: GroupRole;
  onClose: () => void;
  onFormDataChange: (data: Partial<GroupRole>) => void;
  onSubmit: () => void;
}

export function GroupRoleModal({
  isOpen,
  modalType,
  formData,
  onClose,
  onFormDataChange,
  onSubmit,
}: GroupRoleModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="flex fixed inset-0 justify-center items-center p-4 bg-black bg-opacity-50 z-[1000] transition-opacity duration-300"
      style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
    >
      <div className="overflow-auto w-full bg-white rounded-xl shadow-xl max-h-[90vh] max-w-[600px]">
        <header className="flex justify-between items-center px-6 py-5 border-b border-solid border-b-slate-200">
          <h2 className="m-0 text-lg font-semibold text-gray-900">
            {modalType === "create" ? "Thêm bài viết mới" : "Chỉnh sửa bài viết"}
          </h2>
          <button
            className="p-0 text-2xl leading-none text-gray-500 cursor-pointer border-[none] hover:text-gray-700"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        <div className="p-6">
          <GroupRoleForm
            formData={formData}
            modalType={modalType}
            onFormDataChange={onFormDataChange}
            onSubmit={onSubmit}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}
