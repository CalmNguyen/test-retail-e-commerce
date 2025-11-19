"use client";

import { useEffect, useState } from "react";
import {
  BrandDto,
  CategoryDto,
  ProductCreateUpdateDto,
  ProductDetailDto,
  ProductVariantDto,
} from "../../../model/product.model";
import { productApi } from "@/lib/productApi";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

type Props = {
  mode: "create" | "edit";
  product?: ProductDetailDto;
};

export default function ProductForm({ mode, product }: Props) {
  const router = useRouter();

  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [brands, setBrands] = useState<BrandDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: product?.Name ?? "",
    description: product?.Description ?? "",
    categoryId: product?.CategoryId ?? "",
    brandId: product?.BrandId ?? "",
    basePrice: product?.BasePrice ?? 0,
    status: product?.Status ?? "Draft",
    imageUrlsText: product?.ImageUrls.join("\n") ?? "",
  });

  // 🔹 STATE cho list variants
  const [variants, setVariants] = useState<ProductVariantDto[]>(
    product?.Variants?.length
      ? product.Variants
      : [
          {
            Sku: "",
            Color: "",
            Size: "",
            Price: form.basePrice || 0,
            StockQuantity: 0,
            IsDefault: true,
          },
        ]
  );

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [cats, brs] = await Promise.all([
          productApi.getCategories(),
          productApi.getBrands(),
        ]);
        setCategories(cats);
        setBrands(brs);
      } catch (e) {
        console.error(e);
      }
    };
    fetchMeta();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "basePrice" ? Number(value) : value,
    }));
  };

  // 🔹 Thay đổi field của 1 variant
  const handleVariantChange = (
    index: number,
    field: keyof ProductVariantDto,
    value: string | number | boolean
  ) => {
    setVariants((prev) => {
      const updated = [...prev];
      const variant = { ...updated[index] };

      if (field === "Price" || field === "StockQuantity") {
        (variant as any)[field] = Number(value);
      } else if (field === "IsDefault") {
        // Đảm bảo chỉ có 1 default
        updated.forEach((v, i) => {
          updated[i] = { ...v, IsDefault: i === index };
        });
        return updated;
      } else {
        (variant as any)[field] = value;
      }

      updated[index] = variant;
      return updated;
    });
  };

  // 🔹 Thêm dòng variant mới
  const handleAddVariant = () => {
    setVariants((prev) => [
      ...prev,
      {
        Sku: "",
        Color: "",
        Size: "",
        Price: form.basePrice || 0,
        StockQuantity: 0,
        IsDefault: prev.length === 0, // nếu chưa có cái nào thì set default
      },
    ]);
  };

  // 🔹 Xoá dòng variant
  const handleRemoveVariant = (index: number) => {
    setVariants((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      // nếu xoá xong không còn default → set cái đầu làm default
      if (updated.length && !updated.some((v) => v.IsDefault)) {
        updated[0] = { ...updated[0], IsDefault: true };
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validate đơn giản: cần ít nhất 1 variant, và các variant phải có SKU
    if (!variants.length) {
      setError("Please add at least one variant.");
      setLoading(false);
      return;
    }
    if (variants.some((v) => !v.Sku || v.Sku.trim() === "")) {
      setError("Each variant must have a SKU.");
      setLoading(false);
      return;
    }

    const imageUrls = form.imageUrlsText
      .split("\n")
      .map((x: string) => x.trim())
      .filter(Boolean);

    const payload: ProductCreateUpdateDto = {
      Name: form.name,
      Description: form.description || null,
      CategoryId: form.categoryId,
      BrandId: form.brandId || null,
      BasePrice: form.basePrice,
      Status: form.status,
      ExtraAttributes: null, // có thể thêm UI sau
      Variants: variants,
      ImageUrls: imageUrls,
      RowVersion: product?.RowVersion ?? null,
    };

    try {
      if (mode === "create") {
        await productApi.create(payload);
      } else if (mode === "edit" && product) {
        await productApi.update(product.Id, payload);
      }
      toast.success(
        mode === "create" ? "Product created!" : "Product updated!"
      );
      router.push("/admin/product");
      router.refresh();
    } catch (err: any) {
      console.error(err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      {error && (
        <div className="rounded bg-red-100 text-red-700 px-3 py-2 text-sm">
          {error}
        </div>
      )}

      {/* Basic info */}
      <section className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 text-sm"
            rows={3}
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm"
              required
            >
              <option value="">-- Select --</option>
              {categories.map((c) => (
                <option key={c.Id} value={c.Id}>
                  {c.Name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Brand</label>
            <select
              name="brandId"
              value={form.brandId}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm"
            >
              <option value="">-- None --</option>
              {brands.map((b) => (
                <option key={b.Id} value={b.Id}>
                  {b.Name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Base Price</label>
            <input
              type="number"
              name="basePrice"
              value={form.basePrice}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm"
              min={0}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm"
            >
              <option value="Draft">Draft</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </section>

      {/* Variants */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Variants</h2>
          <button
            type="button"
            onClick={handleAddVariant}
            className="text-xs px-3 py-1 rounded bg-gray-800 text-white"
          >
            + Add variant
          </button>
        </div>

        {variants.length === 0 && (
          <p className="text-xs text-gray-500">
            No variants. Click &quot;Add variant&quot; to create one.
          </p>
        )}

        <div className="space-y-3">
          {variants.map((v, index) => (
            <div
              key={index}
              className="border rounded-md p-3 bg-white space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold">
                  Variant #{index + 1}
                </span>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1 text-xs">
                    <input
                      type="checkbox"
                      checked={v.IsDefault}
                      onChange={() =>
                        handleVariantChange(index, "IsDefault", !v.IsDefault)
                      }
                    />
                    Default
                  </label>
                  <button
                    type="button"
                    onClick={() => handleRemoveVariant(index)}
                    className="text-xs text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">SKU</label>
                  <input
                    value={v.Sku}
                    onChange={(e) =>
                      handleVariantChange(index, "Sku", e.target.value)
                    }
                    className="w-full border rounded px-2 py-1 text-xs"
                    placeholder="SKU"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Color
                  </label>
                  <input
                    value={v.Color ?? ""}
                    onChange={(e) =>
                      handleVariantChange(index, "Color", e.target.value)
                    }
                    className="w-full border rounded px-2 py-1 text-xs"
                    placeholder="Black / White..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Size
                  </label>
                  <input
                    value={v.Size ?? ""}
                    onChange={(e) =>
                      handleVariantChange(index, "Size", e.target.value)
                    }
                    className="w-full border rounded px-2 py-1 text-xs"
                    placeholder="M / L / 42..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Price
                  </label>
                  <input
                    type="number"
                    value={v.Price}
                    onChange={(e) =>
                      handleVariantChange(index, "Price", e.target.value)
                    }
                    className="w-full border rounded px-2 py-1 text-xs"
                    min={0}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={v.StockQuantity}
                    onChange={(e) =>
                      handleVariantChange(
                        index,
                        "StockQuantity",
                        e.target.value
                      )
                    }
                    className="w-full border rounded px-2 py-1 text-xs"
                    min={0}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Images */}
      <section>
        <label className="block text-sm font-medium mb-1">
          Image URLs (one per line)
        </label>
        <textarea
          name="imageUrlsText"
          value={form.imageUrlsText}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 text-sm"
          rows={3}
        />
      </section>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center rounded bg-blue-600 text-white text-sm font-medium px-4 py-2 disabled:opacity-50"
      >
        {loading ? "Saving..." : mode === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
}
