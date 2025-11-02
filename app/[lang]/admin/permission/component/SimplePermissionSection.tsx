"use client";
import * as React from "react";

interface SimplePermissionSectionProps {
  title: string;
  checked: boolean;
  onChange: () => void;
  isLast?: boolean;
}

export function SimplePermissionSection({
  title,
  checked,
  onChange,
  isLast = false
}: SimplePermissionSectionProps) {
  return (
    <div
      className="flex justify-between items-center px-6 py-4"
      style={{
        borderBottom: isLast
          ? "none"
          : "1px solid rgba(255, 255, 255, 0.05)",
      }}
    >
      <div className="flex gap-3 items-center">
        <input
          type="checkbox"
          className="w-4 h-4 accent-indigo-500"
          checked={checked}
          onChange={onChange}
        />
        <span className="text-sm font-[510] text-slate-300">
          {title}
        </span>
      </div>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="rgb(94, 106, 210)"
      >
        <path d="M9 5l7 7-7 7" />
      </svg>
    </div>
  );
}
