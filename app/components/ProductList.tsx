"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Loading from "./Loading/loading";


//  Product type
interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  description?: string;
  quantity: number;
  quantityUnit: string;
  price: number;
  city: string;
  address: string;
  imageUrl: string;
  imageKey: string;
}

//  API Response type
interface ApiResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

const  ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  //  Fetch products from backend
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products?page=${page}&limit=10`,
        { cache: "no-store" }
      );

      if (!res.ok) throw new Error("Failed to fetch products");

      const data: ApiResponse = await res.json();
      setProducts(data.items);
      setTotalPages(data.pages);
    } catch (err) {
      console.error("Fetch error:", err);
      setProducts([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  //  Fetch products whenever page changes
  useEffect(() => {
    fetchProducts();
  }, [page,]);

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      {/* Product Cards Section */}
      {loading ? (
       <Loading />
      ) : products.length === 0 ? (
        <p className="text-center text-gray-600">No products found</p>
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ">
          {products.map((product) => (
            <li
              key={product.id}
              className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {/* Product Image */}
              {product.imageUrl ? (
                <div className="relative w-full h-32">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">No Image</span>
                </div>
              )}

              {/* Product Info */}
              <div className="p-3 text-gray-800 text-md">
                <h2 className="font-bold text-md">{product.name}</h2>
                <p className="text-[15px] font-bold text-gray-700">
                  {product.category} <span className="text-gray-800 ">/</span> {product.subCategory}
                </p>
                <p className="text-md font-bold">₹{product.price}</p>
                <p className="text-md font-bold text-gray-700">Location: {product.city}</p>

                <Link
                  href={`/products/${product.id}`}
                  className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-6 text-black">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-50 cursor-pointer"
        >
          Prev
        </button>

        <span className="px-2 py-1">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-50 cursor-pointer"
        >
          Next
        </button>
      </div>
    </main>
  );
}
export default ProductsPage
