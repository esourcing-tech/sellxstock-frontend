"use client";

import AdminOnly from "../components/AdminOnly";
import ProductForm from "../components/ProductForm";

export default function ProductsPage() {
  return (
    <div className="p-2 bg-gray-100 min-h-screen">
      {/* <h1 className="text-2xl font-bold mb-4 text-gray-700">
        Add Product (Admin Only)
      </h1> */}

      {/*  Sirf Admin ke liye Form */}
      <AdminOnly>
        <ProductForm
          onSuccess={() => {
            console.log(" Product added successfully!");
          }}
        />
      </AdminOnly>
    </div>
  );
}
