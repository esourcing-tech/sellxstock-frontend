"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Loading from "@/app/components/Loading/loading";
import { Minus } from "lucide-react";
import axios from "axios";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  category: string;
  subCategory?: string;
  city: string;
  slug: string;
}

// Helper: Convert slug to display name (alloy-steel → Alloy Steel)
const slugToName = (slug: string) => {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Helper: Convert slug to backend format (alloy-steel → Alloy Steel)
const slugToBackendFormat = (slug: string) => {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!category) {
      console.log("No category specified");
      return;
    }

    const fetchProducts = async () => {
      try {
        // Convert URL slug to backend format
        const categoryName = slugToBackendFormat(category);
        
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/products/category/${encodeURIComponent(categoryName)}`, 
          { headers: { "Cache-Control": "no-store" } }
        );
        
        console.log("Fetched products:", res);
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching category products:", err);
        setProducts([]); // Ensure products is set to empty array on error
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, [category]);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen w-full bg-gray-100 p-4 sm:p-6">
      {/* Heading */}
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-gray-800 text-center sm:text-left">
        Category: {slugToName(category)}
      </h1>

      {/* No Products Message */}
      {products.length === 0 ? (
        <p className="text-center text-gray-600 text-base sm:text-lg">
          No products found in this category.
        </p>
      ) : (
        /* Grid Responsive */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.slug}`}
              className="border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-lg bg-white transition-transform hover:scale-105"
            >
              {/* Image */}
              <div className="relative w-full h-40 sm:h-48 md:h-56">
                <Image
                  src={p.imageUrl || "/placeholder.png"}
                  alt={p.name}
                  fill
                  className="object-contain rounded-md"
                />
              </div>

              {/* Content */}
              <div className="mt-3">
                <h2 className="font-semibold text-gray-800 text-base sm:text-lg truncate">
                  {p.name}
                </h2>

                <p className="text-sm sm:text-md text-gray-600 flex items-center gap-1">
                  {p.category}
                  {p.subCategory && (
                    <>
                      <Minus className="w-4 h-4 inline text-gray-500" />
                      {p.subCategory}
                    </>
                  )}
                </p>

                <p className="text-sm text-gray-500">{p.city}</p>

                <p className="text-base sm:text-lg font-bold text-gray-800 mt-2">
                  ₹{p.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;