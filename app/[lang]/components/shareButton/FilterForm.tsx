"use client";
import { use, useState } from "react";

export default function FilterForm() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [pageSize, setPageSize] = useState(20);
  const [page, setPage] = useState(1);

  // 💡 Tính ngày
  const today = new Date();
  const todayIso = today.toISOString().split("T")[0];
  const sevenDaysAgoIso = new Date(today.setDate(today.getDate() - 7))
    .toISOString()
    .split("T")[0];
  const thirtyDaysAgoIso = new Date(today.setDate(today.getDate() - 30))
    .toISOString()
    .split("T")[0];

  const onSubmitFilter = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ fromDate, toDate, pageSize });
  };

  return (
    <form
      onSubmit={onSubmitFilter}
      className="mb-5 rounded-2xl border bg-white p-4 shadow-sm"
    >
      {/* ... phần form bạn đã có ở trên */}
    </form>
  );
}
