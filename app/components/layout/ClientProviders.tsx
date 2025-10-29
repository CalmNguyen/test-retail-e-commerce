// app/components/ClientProviders.tsx
"use client";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ClientProviders() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      {/* thêm các client-only global widgets khác ở đây nếu cần */}
    </>
  );
}
