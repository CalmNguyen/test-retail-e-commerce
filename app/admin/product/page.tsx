// app/products/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PagedResult, ProductListItemDto } from "@/app/model/product.model";
import { productApi } from "@/lib/productApi";
import { toast } from "react-toastify";

export default function ProductsPage() {
  const router = useRouter();

  const [data, setData] = useState<PagedResult<ProductListItemDto> | null>(null);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await productApi.getList({
        page,
        pageSize,
        keyword: keyword || undefined,
      });
      setData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await productApi.delete(id);
      fetchData();
      toast.success("Delete successful");
    } catch (e) {
      console.error(e);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Products</h1>
        <button
          onClick={() => router.push("/admin/product/new")}
          className="rounded bg-green-600 text-white px-4 py-2 text-sm font-medium"
        >
          + New Product
        </button>
      </div>

      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search by name..."
          className="border rounded px-3 py-2 text-sm flex-1"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 text-white px-4 py-2 text-sm font-medium"
        >
          Search
        </button>
      </form>

      {loading && <div className="text-sm text-gray-500 mb-2">Loading...</div>}

      <div className="border rounded-md overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Category</th>
              <th className="px-3 py-2 text-left">Brand</th>
              <th className="px-3 py-2 text-right">Base Price</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.Items?.length ? (
              data.Items.map((p) => (
                <tr key={p.Id} className="border-t">
                  <td className="px-3 py-2">{p.Name}</td>
                  <td className="px-3 py-2">{p.CategoryName ?? "-"}</td>
                  <td className="px-3 py-2">{p.BrandName ?? "-"}</td>
                  <td className="px-3 py-2 text-right">
                    {p.BasePrice.toLocaleString("vi-VN")}
                  </td>
                  <td className="px-3 py-2">{p.Status}</td>
                  <td className="px-3 py-2 text-right space-x-2">
                    <button
                      onClick={() => router.push(`/admin/product/${p.Id}`)}
                      className="text-xs px-3 py-1 rounded border border-blue-600 text-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.Id)}
                      className="text-xs px-3 py-1 rounded border border-red-600 text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-3 py-4 text-center text-sm text-gray-500" colSpan={6}>
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {data && data.TotalItems > pageSize && (
        <div className="flex justify-end items-center gap-3 mt-3 text-sm">
          <span>
            Page {data.Page} /{" "}
            {Math.ceil(data.TotalItems / data.PageSize)}
          </span>
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <button
            disabled={data.Page * data.PageSize >= data.TotalItems}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}