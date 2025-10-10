"use client";
import * as React from "react";
import { PermissionResponse } from "@/app/model/permission.model";

interface PermissionsContentProps {
  groupRoleRole: PermissionResponse[];
  onTogglePermission: (roleId: number, newValue: boolean) => void;
  handleUpdatePermission: (formData: PermissionResponse[]) => void;
}

export function PermissionsContent({
  groupRoleRole,
  onTogglePermission,
  handleUpdatePermission
}: PermissionsContentProps) {
  // 🔹 Nhóm theo ControllerName
  const groupedPermissions = React.useMemo(() => {
    const groups: Record<string, PermissionResponse[]> = {};
    groupRoleRole.forEach((item) => {
      if (!groups[item.ControllerName]) groups[item.ControllerName] = [];
      groups[item.ControllerName].push(item);
    });
    return groups;
  }, [groupRoleRole]);

  // 🔹 Trạng thái expand/thu gọn từng nhóm
  const [expandedGroups, setExpandedGroups] = React.useState<Record<string, boolean>>({});

  const toggleGroup = (controller: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [controller]: !prev[controller],
    }));
  };

  return (
    <main className="flex-1 px-8 py-6">
      <header className="flex gap-2 items-center mb-8">
        <div className="flex justify-center items-center w-5 h-5 bg-green-400 rounded">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span className="text-base text-green-400 font-[510]">
          Danh sách quyền theo nhóm (Controller)
        </span>
      </header>

      <section className="overflow-hidden rounded-lg border border-solid bg-stone-950 border-white border-opacity-10">
        {Object.entries(groupedPermissions).map(([controller, roles]) => {
          const allChecked = roles.every((r) => r.IsCheck);
          const someChecked = roles.some((r) => r.IsCheck);
          return (
            <div
              key={controller}
              className="px-4 py-2 border-b border-solid border-b-white border-b-opacity-10"
            >
              {/* 🔹 Header nhóm quyền */}
              <div
                className="flex justify-between items-center mb-3 cursor-pointer"
                onClick={() => toggleGroup(controller)}
              >
                <div className="flex gap-3 items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-indigo-500"
                    checked={allChecked}
                    ref={(el) => {
                      if (el) el.indeterminate = !allChecked && someChecked;
                    }}
                    onChange={async (e) => {
                      e.stopPropagation();
                      const newValue = e.target.checked;
                      const updatedRoles = roles.map((r) => ({
                        ...r,
                        IsCheck: newValue,
                      }));
                      roles.forEach((r) =>
                        onTogglePermission(r.RoleId, e.target.checked)
                      );
                      await handleUpdatePermission(updatedRoles);
                    }}
                  />
                  <span className="text-sm font-[510] text-slate-300">
                    {controller}
                  </span>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="rgb(94, 106, 210)"
                  className={`transition-transform duration-150 ${
                    expandedGroups[controller] ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* 🔹 Danh sách quyền trong nhóm */}
              {expandedGroups[controller] && (
                <div className="flex flex-col gap-3 pl-7">
                  {roles.map((role) => (
                    <div className="flex gap-3 items-center" key={role.RoleId}>
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-indigo-500"
                        checked={role.IsCheck}
                        onChange={async (e) =>
                        {
                          onTogglePermission(role.RoleId, e.target.checked)
                          await handleUpdatePermission([{...role, IsCheck: e.target.checked}]);
                        }
                        }
                      />
                      <span
                        className="text-sm font-[510]"
                        style={{
                          color: role.IsCheck
                            ? "rgb(208, 214, 224)"
                            : "rgb(138, 143, 152)",
                        }}
                      >
                        {role.RoleName}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </main>
  );
}
