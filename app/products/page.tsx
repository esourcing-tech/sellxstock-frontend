"use client";

import AdminOnly from "../components/AdminOnly";
import ProductForm from "../components/ProductForm";

export default function ProductsPage() {
  return (
    <div className="p-2 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4 text-gray-700"></h1>

      {/*  Sirf admin ko form dikhega */}
      <AdminOnly>
  {isFormOpen && (
    <ProductForm
      productId={editingProductId ?? undefined} // agar edit karna hai toh pass karna
      onSuccess={() => {
        setIsFormOpen(true);
        setEditingProductId(ProductIp);
        fetchProducts(); // refresh after add/update
      }}
    />
  )}
</AdminOnly>

    </div>
  );
}


