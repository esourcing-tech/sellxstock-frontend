"use client";

import { useEffect, useState } from "react";
import ProductList from "./ProductList";
import { useSearch } from "./context/SearchContext";
import { Product } from "./product";

interface ApiResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

const HomeClient = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const { searchQuery, location } = useSearch();

  const fetchProducts = async () => {
    setLoading(true);

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://13.219.22.20:5000/api";

      const url = `${baseUrl}/products?page=${page}&limit=12${
        searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""
      }${location ? `&location=${encodeURIComponent(location)}` : ""}`;

      const res = await fetch(url, { cache: "no-store" });
      const data: ApiResponse = await res.json();

      setProducts(data.items || []);
      setTotalPages(data.pages || 1);
    } catch (error) {
      setProducts([]);
      setTotalPages(1);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, [page, searchQuery, location]);

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      {loading ? (
        <div className="p-4 text-gray-500">Loading...</div>
      ) : products.length > 0 ? (
        <ProductList
          products={products}
          loading={loading}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
        />
      ) : (
        <div className="text-center text-gray-500">No products found</div>
      )}
    </div>
  );
};

export default HomeClient;
