// "use client";
// import Link from "next/link";
// import { ReactNode, useState } from "react";

// export default function AdminLayout({ children }: { children: ReactNode }) {
//   const [isOpen, setIsOpen] = useState(true);

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <aside
//         className={`bg-gray-800 text-white transition-all duration-300 ${
//           isOpen ? "w-64" : "w-16"
//         }`}
//       >
//         <div className="flex items-center justify-between p-4">
//           <h1 className={`text-xl font-bold ${isOpen ? "block" : "hidden"}`}>Admin</h1>
//           <button
//             className="text-white md:hidden"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             ☰
//           </button>
//         </div>

//         <nav className="flex flex-col mt-6 gap-2">
//           <Link
//             href="/admin"
//             className="px-4 py-2 hover:bg-gray-700 rounded"
//           >
//             Dashboard
//           </Link>
//           <Link
//             href="/admin/users"
//             className="px-4 py-2 hover:bg-gray-700 rounded"
//           >
//             Users
//           </Link>
//           <Link
//             href="/admin/blog"
//             className="px-4 py-2 hover:bg-gray-700 rounded"
//           >
//             Quản lý bài viết
//           </Link>
//           <Link
//             href="/admin/group-role"
//             className="px-4 py-2 hover:bg-gray-700 rounded"
//           >
//             Quản lý nhóm quyền
//           </Link>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <main className="flex-1 p-6">
//         {children}
//       </main>
//     </div>
//   );
// }
"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { ToastContainer } from "react-toastify";
// import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
    
//   const user = useSelector((state: RootState) => state.user);
//   console.log("User in AdminLayout:", user); // Debugging line
  return (
    <div className="flex min-h-screen bg-gray-100">
        <ToastContainer position="top-right" autoClose={3000} />
      {/* Sidebar */}
      <aside className={`bg-white shadow h-screen transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"}`}>
        <div className="p-4 font-bold text-lg text-black">CMS</div>
        <nav className="mt-4 flex flex-col gap-2 text-gray-700">
          <Link href="/admin/blog" className="px-4 py-2 hover:bg-gray-100 rounded">Quản lý bài viết</Link>
          <Link href="/admin/users" className="px-4 py-2 hover:bg-gray-100 rounded">Quản lý tài khoản</Link>
          <Link href="/admin/group-role" className="px-4 py-2 hover:bg-gray-100 rounded">Quản lý nhóm quyền</Link>
          <Link href="/admin/selling-account" className="px-4 py-2 hover:bg-gray-100 rounded">Quản lý tài khoản bán</Link>
          <Link href="/admin/permission" className="px-4 py-2 hover:bg-gray-100 rounded">Quản lý quyền</Link>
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
            <img src="/avatar.png" alt="Avatar" className="w-8 h-8 rounded-full"/>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
