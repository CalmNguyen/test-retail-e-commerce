"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { ToastContainer } from "react-toastify";
import { PermissionResponse } from "@/app/model/permission.model";
// import { permissionService } from "../service/permissionService";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [permissions, setPermissions] = useState<PermissionResponse[]>([]);

  const checkPermission = (permissionKey: string): boolean => {
    return permissions.some((p) => p.RoleCode === permissionKey);
  };

  const getListPermission = async () => {
    setPermissions([
      {
        RoleCode: "ProductsManage",
        GroupRoleId: 0,
        RoleId: 0,
        RoleName: "",
        ControllerName: "",
        IsCheck: false
      },])
    // const list = await permissionService.getPermission();
    // if (list?.data?.Data) {
    //   setPermissions(list.data.Data);
    // }
  };

  useEffect(() => {
    getListPermission();
  }, []);

  // Protected link WITHOUT language system
  function ProtectedLink({
    href,
    permission,
    className,
    children,
  }: {
    href: string;
    permission: string;
    className?: string;
    children: React.ReactNode;
  }) {
    const hasPermission = checkPermission(permission);
    if (!hasPermission) return null;

    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Sidebar */}
      <aside
        className={`bg-white shadow h-screen transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-16"
        }`}
      >
        <div className="p-4 font-bold text-lg">CMS</div>

        <nav className="mt-4 flex flex-col gap-2 text-gray-700">
          <ProtectedLink
            href="/admin/products"
            permission="ProductsManage"
            className="px-4 py-2 hover:bg-gray-100 rounded"
          >
            Manage Products
          </ProtectedLink>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center text-gray-700">
          <div>
            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ☰
            </button>
            <span className="ml-2 font-semibold">Hello, Nguyễn Trọng Thái</span>
          </div>

          <div className="flex items-center gap-4">
            <span>75,607,828 VND</span>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}