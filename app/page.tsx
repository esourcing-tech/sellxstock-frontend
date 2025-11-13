"use client";
import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import { useSearch } from "./components/context/SearchContext";
import { Product } from "./components/product";
import SeoHead from "./(seo)/SeoHead";
interface ApiResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

const Page = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { searchQuery, location } = useSearch();

  const fetchProducts = async () => {
    setLoading(true);
    const limit = 12;

    try {
      // ✅ Ensure correct API base URL
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://13.219.22.20:5000/api";
      console.log("Base URL:", baseUrl);
      const url = `${baseUrl}/products?page=${page}&limit=${limit}${
        searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""
      }${location ? `&location=${encodeURIComponent(location)}` : ""}`;

      console.log("Fetching from:", url);

      // ✅ Use fetch safely with headers
      const res = await fetch(url, {
        method: "GET",
        headers: { "Cache-Control": "no-store" },
      });

      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);

      const data: ApiResponse = await res.json();
      console.log("Fetched data:", data);

      // ✅ Make sure data.items exists
      setProducts(data.items || []);
      setTotalPages(data.pages || 1);
    } catch (err) {
      console.error("Fetch error:", err);
      setProducts([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  // Fetch products when filters change
  useEffect(() => {
    fetchProducts();
  }, [page, searchQuery, location]);

  // Debug render to confirm data
  if (loading) return <div className="p-4 text-gray-500">Loading...</div>;

  return (
    <>
      <SeoHead
        title="SellXStock | B2B Scrap Marketplace"
        description="Buy & sell verified industrial scrap materials — metals, machinery, MEP items with best prices. India's trusted B2B scrap marketplace."
        canonical="https://www.sellxstock.com"
      />

      {/* SEO H1 Added */}
      <h1 className="text-center text-2xl font-bold text-gray-800 mt-4">
        Buy & Sell Industrial Scrap Materials in India – SellxStock
      </h1>

      <div className="p-4 bg-gray-100 min-h-screen">
        {products.length > 0 ? (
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
    </>
  );
};

export default Page;
