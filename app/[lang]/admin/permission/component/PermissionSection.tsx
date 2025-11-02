"use client";
import * as React from "react";
import { PermissionItem } from "./PermissionItem";

interface PermissionSectionProps {
  title: string;
  permissions: Record<string, boolean>;
  expanded: boolean;
  onToggleSection: () => void;
  onTogglePermission: (key?: string) => void;
  isLast?: boolean;
}

export function PermissionSection({
  title,
  permissions,
  expanded,
  onToggleSection,
  onTogglePermission,
  isLast = false
}: PermissionSectionProps) {
  const hasAnyChecked = Object.values(permissions).some(v => v);

  return (
    <div>
      <div
        className="flex justify-between items-center px-6 py-4 border-b border-solid cursor-pointer border-b-white border-b-opacity-10"
        onClick={onToggleSection}
        style={{
          borderBottom: isLast && !expanded ? "none" : "1px solid rgba(255, 255, 255, 0.1)"
        }}
      >
        <div className="flex gap-3 items-center">
          <input
            type="checkbox"
            className="w-4 h-4 accent-indigo-500"
            checked={hasAnyChecked}
            onChange={(event) => {
              event.stopPropagation();
              onTogglePermission();
            }}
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
          className="transition-transform duration-[0.15s] ease-[ease]"
          style={{
            transform: expanded
              ? title === "Quản lý định danh" ? "rotate(180deg)" : "rotate(90deg)"
              : "rotate(0deg)",
          }}
        >
          <path d={title === "Quản lý định danh" ? "M19 9l-7 7-7-7" : "M9 5l7 7-7 7"} />
        </svg>
      </div>
      {expanded && (
        <div className="flex flex-col gap-3 pr-6 pb-4 pl-7 border-b border-solid border-b-white border-b-opacity-10">
          {Object.entries(permissions).map(([key, value]) => (
            <PermissionItem
              key={key}
              label={key}
              checked={value}
              onChange={() => onTogglePermission(key)}
              showActionIcon={key.includes("Action")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
