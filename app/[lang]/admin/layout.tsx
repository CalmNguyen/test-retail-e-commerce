"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { ToastContainer } from "react-toastify";
import { PermissionResponse } from "@/app/model/permission.model";
import { permissionService } from "../service/permissionService";
import { Lang } from "@/app/lib/meta-i18n";
import { useParams } from "next/navigation";

interface AdminLayoutProps {
  children: ReactNode;
}
function useLang(): Lang {
  const params = useParams<{ lang?: string }>();
  const lang = (params?.lang as Lang) || "vi";
  return lang;
}
function withLang(lang: Lang, href: string) {
  const clean = href.startsWith("/") ? href : `/${href}`;
  // nếu đã có prefix lang rồi thì giữ nguyên
  if (clean.startsWith(`/${lang}/`) || clean === `/${lang}`) return clean;
  return `/${lang}${clean}`;
}
export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [permissions, setPermissions] = useState<PermissionResponse[]>([]);
  const checkPermission = (permissionKey: string): boolean => {
    return permissions.some(p => p.RoleCode === permissionKey);
  }
  const getListPermission = async () => {
    var list = await permissionService.getPermission();
    if (list && list.data && list.data.Data) {
      setPermissions(list.data.Data);
    }
  }
  useEffect(() => {
    const fetchPermissions = async () => {
      await getListPermission();
    };
    fetchPermissions();
  }, []);

  interface ProtectedLinkProps {
    href: string;
    permission: string;
    className?: string;
    children: React.ReactNode;
  }
  const lang = useLang();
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
    const lang = useLang();
    if (!hasPermission) return null;

    return (
      <Link href={withLang(lang, href)} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      {/* Sidebar */}
      <aside className={`bg-white shadow h-screen transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"}`}>
        <div className="p-4 font-bold text-lg text-black">CMS</div>
        <nav className="mt-4 flex flex-col gap-2 text-gray-700">
          <ProtectedLink href="/admin/blog" permission="BlogManage" className="px-4 py-2 hover:bg-gray-100 rounded">
            Quản lý bài viết
          </ProtectedLink>
          <ProtectedLink href="/admin/users" permission="UserManage" className="px-4 py-2 hover:bg-gray-100 rounded">
            Quản lý tài khoản
          </ProtectedLink>

          <ProtectedLink href="/admin/group-role" permission="GroupRoleManage" className="px-4 py-2 hover:bg-gray-100 rounded">
            Quản lý nhóm quyền
          </ProtectedLink>

          <ProtectedLink href="/admin/selling-account" permission="SellingAccountManage" className="px-4 py-2 hover:bg-gray-100 rounded">
            Quản lý tài khoản bán
          </ProtectedLink>

          <ProtectedLink href="/admin/permission" permission="PermissionManage" className="px-4 py-2 hover:bg-gray-100 rounded">
            Quản lý quyền
          </ProtectedLink>

        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center text-gray-700">
          <div>
            <button className="md:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
            <span className="ml-2 font-semibold">Hello, Nguyễn Trọng Thái</span>
          </div>
          <div className="flex items-center gap-4">
            <span>75.607.828 VND</span>
            <img src="/avatar.png" alt="Avatar" className="w-8 h-8 rounded-full" />
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
