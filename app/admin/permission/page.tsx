"use client";
import * as React from "react";
import { useState } from "react";
import { RoleSelector } from "./component/RoleSelector";
import { PermissionsContent } from "./component/PermissionsContent";
import { permissionService } from "@/app/service/permissionService";
import { BaseItemDropdownListResponse } from "@/app/model/base.model";
import { commonService } from "@/app/service/commonService";
import { PermissionResponse } from "@/app/model/permission.model";
import { toast } from "react-toastify";

export function PermissionsManager() {
  const [selectedGroupRole, setSelectedGroupRole] = useState<BaseItemDropdownListResponse>();

  const [roles, setRoles] = useState<BaseItemDropdownListResponse[]>();
  const getListGroupRole = async () => {
    var res = await commonService.getList();
    setRoles(res?.data?.Data ?? []);
    if(res.data.Data && res.data.Data.length > 0){
      setSelectedGroupRole(res.data.Data[0]);
    }
  }
  const getListGroupRoleRole = async () => {
    let groupRoleId = selectedGroupRole?.Id || 0;
    if((groupRoleId) == 0)
        return;
    var res = await permissionService.getListRoleGroupRole(groupRoleId);
    setPermissions(res?.data?.Data ?? []);
  }
  React.useEffect(() => {
    getListGroupRole();
  }, []);
  React.useEffect(() => {
    getListGroupRoleRole();
  }, [selectedGroupRole]);

  function selectRole(role: BaseItemDropdownListResponse | null) {
    if (!role) {
        return;
    }
    setSelectedGroupRole(role);
  }
  const [permissions, setPermissions] = useState<PermissionResponse[]>([]);
  const handleTogglePermission = (roleId: number, newValue: boolean) => {
    setPermissions((prev) =>
      prev.map((p) =>
        p.RoleId === roleId ? { ...p, IsCheck: newValue } : p
      )
    );
  };
  const handleUpdatePermission = async (formData : PermissionResponse[]) => {
      try {
        const response = await permissionService.updateRoleGroupRole(formData);
        if (response.data.Id > 0) {
          toast.success("Cập nhật thành công!");
        }
        else{
          toast.error("Cập nhật thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
        }
      } catch (error) {
        console.error("Error updating post:", error);
      }
      finally {
            getListGroupRoleRole();
      }
    };
  return (
    <div className="flex min-h-screen bg-zinc-950 text-stone-50">
      <RoleSelector
        roles={roles || null}
        selectedGroupRole={selectedGroupRole || null}
        onSelectGroupRole={selectRole || (() => {})}
      />
      <PermissionsContent
        groupRoleRole={permissions}
        onTogglePermission={handleTogglePermission}
        handleUpdatePermission = {handleUpdatePermission}
        />
    </div>
  );
}

export default PermissionsManager;
