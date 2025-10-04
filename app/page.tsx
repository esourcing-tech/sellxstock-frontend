"use client";
import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import { useSearch } from "./components/context/SearchContext";
import { Product } from "./components/product"; 
import axios from "axios";

interface ApiResponse {
  items: Product[];
  total: number;      // total number of products
  page: number;       // current page
  limit: number;      // items per page
  pages: number;      // total number of pages
}

const Page = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { searchQuery, location } = useSearch();
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({ lat: 0, lng: 0 });

  const fetchProducts = async () => {
    setLoading(true);
    const limit = 10;
    try {
      // Backend URL
      let url = `${process.env.NEXT_PUBLIC_API_URL}/products?page=${page}&limit=${limit}`;
      if (searchQuery) url += `&q=${encodeURIComponent(searchQuery)}`;
      if (location) url += `&location=${encodeURIComponent(location)}`;
      
      

      const res = await axios.get(url, { headers: { "Cache-Control": "no-store" } });
      console.log("Response:", res);
      console.log("Fetching products from:", url);
      if (res.status !== 200) throw new Error("Failed to fetch products");

      const data: ApiResponse = res.data;
      console.log('Fetched data:', data);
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

  useEffect(() => {
    setCoords({ lat: 0, lng: 0 });
    setPage(1);
  }, [searchQuery,location]);

  useEffect(() => {
    fetchProducts();
  }, [page, searchQuery, location, coords]);

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <ProductList
        products={products}
        loading={loading}
        page={page}
        totalPages={totalPages}
        setPage={setPage}
      />
    </div>
  );
};

export default Page;
