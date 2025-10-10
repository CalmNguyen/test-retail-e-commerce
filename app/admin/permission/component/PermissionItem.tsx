"use client";
import * as React from "react";

interface PermissionItemProps {
  label: string;
  checked: boolean;
  onChange: () => void;
  showActionIcon?: boolean;
}

export function PermissionItem({ label, checked, onChange, showActionIcon }: PermissionItemProps) {
  return (
    <div className="flex gap-3 items-center">
      <input
        type="checkbox"
        className="w-4 h-4 accent-indigo-500"
        checked={checked}
        onChange={onChange}
      />
      <span
        className="text-sm font-[510]"
        style={{
          color: checked
            ? "rgb(208, 214, 224)"
            : "rgb(138, 143, 152)",
        }}
      >
        {label}
      </span>
      {showActionIcon && (
        <div className="flex gap-1 items-center ml-auto">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="rgb(94, 106, 210)"
          >
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      )}
    </div>
  );
}
