"use client";
import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import { useSearch } from "./components/context/SearchContext";
import AdminOnly  from "./components/AdminOnly";

interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  description?: string;
  price?: number;
  imageUrl?: string;
}

interface ApiResponse {
  items: Product[];
  pages: number;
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
  try {
    let url = `${process.env.NEXT_PUBLIC_API_URL}/products?page=${page}&limit=10`;

    if (searchQuery && searchQuery.trim() !== "") url += `&q=${encodeURIComponent(searchQuery)}`;
    if (location && location.trim() !== "") url += `&location=${encodeURIComponent(location)}`;
    if (coords.lat !== 0 && coords.lng !== 0) url += `&lat=${coords.lat}&lng=${coords.lng}`;

    const res = await fetch(url, { cache: "no-store" });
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


  useEffect(() => {
    setCoords({ lat: 0, lng: 0})
    setPage(1);
  }, [searchQuery]);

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
