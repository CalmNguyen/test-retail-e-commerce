"use client";
import { BaseItemDropdownListResponse } from "@/app/model/base.model";
import * as React from "react";

interface RoleSelectorProps {
  roles: BaseItemDropdownListResponse[] | null;
  selectedGroupRole: BaseItemDropdownListResponse | null;
  onSelectGroupRole: (role: BaseItemDropdownListResponse | null) => void;
}

export function RoleSelector({ roles, selectedGroupRole, onSelectGroupRole }: RoleSelectorProps) {
  return (
    <aside className="px-0 py-6 w-80 border-r border-solid bg-stone-950 border-r-white border-r-opacity-10">
      <header className="px-6 py-0 mb-8">
        <h1 className="mx-0 mt-0 mb-6 text-xl tracking-tight font-[510] text-stone-50">
          Quản lý quyền
        </h1>
        <div className="flex gap-2 items-center mb-4">
          <div className="flex justify-center items-center w-5 h-5 bg-indigo-500 rounded">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <span className="text-base text-indigo-500 font-[510]">
            Nhóm quyền
          </span>
        </div>
      </header>
      <nav className="px-2 py-0">
        {roles?.map((role) => (
          <button
            className="role-item px-4 py-3 mx-0 my-0.5 text-sm rounded-md transition-all cursor-pointer duration-[0.15s] ease-[ease] font-[510] w-full text-left"
            key={role.Id}
            onClick={() => onSelectGroupRole(role)}
            style={{
              backgroundColor:
                selectedGroupRole?.Id === role.Id ? "rgb(20, 21, 22)" : "transparent",
              color:
                selectedGroupRole?.Id === role.Id
                  ? "rgb(247, 248, 248)"
                  : "rgb(138, 143, 152)",
            }}
          >
            {role.Name}
          </button>
        ))}
      </nav>
    </aside>
  );
}
