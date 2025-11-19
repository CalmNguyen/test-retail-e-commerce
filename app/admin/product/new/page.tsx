// app/products/new/page.tsx
"use client";
import ProductForm from "../components/ProductForm";

export default function NewProductPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">Create Product</h1>
      <ProductForm mode="create" />
    </div>
  );
}
