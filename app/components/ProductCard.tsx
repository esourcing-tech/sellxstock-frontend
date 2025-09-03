"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  specification?: string;
  description?: string;
  quantity: number;
  quantityUnit: string;
  price: number;
  city: string;
  address: string;
  imageUrl: string;
}

interface ApiResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

const ProductCard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products?q=${query}&page=${page}&limit=10`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("Failed to fetch products");

      const data: ApiResponse = await res.json();
      setProducts(data.items);
      setTotalPages(data.pages);
    } catch (err) {
      console.error(err);
      setProducts([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      {/* Page Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-6 text-gray-800"
      >
        Products
      </motion.h1>

      {/* Search Bar */}
      <motion.form
        onSubmit={handleSearch}
        className="flex items-center gap-2 mb-8 max-w-lg"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <input
          type="text"
          placeholder="Search by name or location..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow"
        >
          Search
        </motion.button>
      </motion.form>

      {/* Product List */}
      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-600">No products found</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, index) => (
            <motion.li
              key={p.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              {/* Image */}
              {p.imageUrl && (
                <div className="relative w-full h-48">
                  <Image
                    src={p.imageUrl}
                    alt={p.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Details */}
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="font-semibold text-lg text-gray-800">
                  {p.name}
                </h2>
                <p className="text-sm text-gray-500 mb-2">
                  {p.category} → {p.subCategory}
                </p>
                <p className="text-sm text-gray-700 mb-1">
                  <span className="font-medium">Price:</span> ₹{p.price} /{" "}
                  {p.quantityUnit}
                </p>
                <p className="text-sm text-gray-600 line-clamp-2 flex-grow">
                  {p.description}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  📍 {p.address || p.city}
                </p>

                {/* Action */}
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Link
                    href={`/products/${p.id}`}
                    className="mt-4 inline-block text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
                  >
                    View Details
                  </Link>
                </motion.div>
              </div>
            </motion.li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      <motion.div
        className="flex items-center justify-center gap-4 mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <motion.button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          whileTap={{ scale: 0.9 }}
          className="px-4 py-2 border rounded-lg bg-white shadow disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
        >
          Prev
        </motion.button>
        <span className="text-gray-700 font-medium">
          Page {page} of {totalPages}
        </span>
        <motion.button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          whileTap={{ scale: 0.9 }}
          className="px-4 py-2 border rounded-lg bg-white shadow disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
        >
          Next
        </motion.button>
      </motion.div>
    </main>
  );
}
export default ProductCard