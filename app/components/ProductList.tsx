"use client";
import { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import Image from "next/image";
import Loading from "./Loading/loading";
import { Product } from "@/app/components/product";

interface ProductListProps {
  products: Product[];
  loading: boolean;
  page: number;
  totalPages: number;
  setPage: Dispatch<SetStateAction<number>>;
}

const ProductList = ({ products, loading, page, totalPages, setPage }: ProductListProps) => {
  if (loading) return <Loading />;

  return (
    <main className="p-4 sm:p-6 min-h-screen bg-gray-50">
      {products.length === 0 ? (
        <p className="text-center text-gray-600">No products found</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <li
              key={product.id}
              className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {product.imageUrl ? (
                <div className="relative w-full h-40 sm:h-48 md:h-56">
                  <Image
                    src={product.imageUrl}
                    alt={product.name || "Product image"}
                    fill
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="w-full h-40 sm:h-48 md:h-56 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-sm sm:text-base">No Image</span>
                </div>
              )}

              <div className="p-3 sm:p-4 text-gray-800 text-sm sm:text-base">
                <h2 className="font-bold text-base sm:text-lg line-clamp-1">{product.name}</h2>
                <p className="text-sm text-gray-700 line-clamp-1">
                  {product.category} <span className="text-gray-800">/</span> {product.subCategory}
                </p>
                <p className="text-base font-bold">
                  ₹{product.price?.toLocaleString() || "N/A"}
                </p>
                <p className="text-sm text-gray-700">Location: {product.city || "Unknown"}</p>

                <Link
                  href={`/products/${product.slug || product.id}`}
                  className="mt-3 inline-block bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
                >
                  View Details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center flex-wrap gap-2 sm:gap-4 mt-6 text-black">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 disabled:opacity-50 cursor-pointer transition w-auto min-w-[90px] text-sm sm:text-base"
        >
          Prev
        </button>

        <span className="px-3 py-1 text-sm sm:text-base font-medium whitespace-nowrap">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 disabled:opacity-50 cursor-pointer transition w-auto min-w-[90px] text-sm sm:text-base"
        >
          Next
        </button>
      </div>
    </main>
  );
};

export default ProductList;
