// app/products/[id]/page.tsx
import { productApi } from "@/lib/productApi";
import ProductForm from "../components/ProductForm";

type Props = {
  params: { id: string };
};

export default async function EditProductPage({ params }: Props) {
  const product = await productApi.getById(params.id);
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">Edit Product</h1>
      <ProductForm mode="edit" product={product} />
    </div>
  );
}