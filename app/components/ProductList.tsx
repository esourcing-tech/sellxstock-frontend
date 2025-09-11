"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Loading from "./Loading/loading";
import { useSearch } from "./context/SearchContext";

// Product type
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

// API Response type
interface ApiResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}


const ProductsPage = ({products, loading, page, totalPages, setPage}) => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
// const { searchQuery , location} = useSearch();


// const fetchProducts = async () => {
//   setLoading(true);
//   try {
//     let url = `${process.env.NEXT_PUBLIC_API_URL}/products?page=${page}&limit=10`;

//     if (searchQuery) url += `&q=${encodeURIComponent(searchQuery)}`;
//     if (location) url += `&location=${encodeURIComponent(location)}`; 

//     const res = await fetch(url, { cache: "no-store" });
//     if (!res.ok) throw new Error("Failed to fetch products");

//     const data: ApiResponse = await res.json();
//     setProducts(data.items);
//     setTotalPages(data.pages);
//   } catch (err) {
//     console.error("Fetch error:", err);
//     setProducts([]);
//     setTotalPages(1);
//   } finally {
//     setLoading(false);
//   }
// };




// useEffect(() => {
//   setPage(1); 
// }, [searchQuery]);

// useEffect(() => {
//   fetchProducts();
// }, [page, searchQuery, location]);


  return (
    <main className="p-4 sm:p-6 min-h-screen bg-gray-50">

      {loading ? (
        <Loading />
      ) : products.length === 0 ? (
        <p className="text-center text-gray-600">No products found</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product: Product) => (
            <li
              key={product.id}
              className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {/* Product Image */}
              {product.imageUrl ? (
                <div className="relative w-full h-40 sm:h-48 md:h-56">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="w-full h-40 sm:h-48 md:h-56 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-sm sm:text-base">
                    No Image
                  </span>
                </div>
              )}

              {/* Product Info */}
              <div className="p-3 sm:p-4 text-gray-800 text-sm sm:text-base">
                <h2 className="font-bold text-base sm:text-lg line-clamp-1">
                  {product.name}
                </h2>
                <p className="text-sm text-gray-700 line-clamp-1">
                  {product.category}{" "}
                  <span className="text-gray-800">/</span>{" "}
                  {product.subCategory}
                </p>
                <p className="text-base font-bold">₹{product.price}</p>
                <p className="text-sm text-gray-700">
                  Location: {product.city}
                </p>

                <Link
                  href={`/products/${product.id}`}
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
      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 mt-6 text-black">
        <button
          disabled={page === 1}
          onClick={() => setPage((p: number) => p - 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-50 cursor-pointer w-full sm:w-auto"
        >
          Prev
        </button>

        <span className="px-2 py-1 text-sm sm:text-base">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p: number) => p + 1)}
          className="px-4 py-2 border rounded-lg disabled:opacity-50 cursor-pointer w-full sm:w-auto"
        >
          Next
        </button>
      </div>
    </main>
  );
};
export default ProductsPage;
