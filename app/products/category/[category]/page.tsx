"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Loading from "@/app/components/Loading/loading";
import { Minus } from "lucide-react";
import axios from "axios";
import SEO from "@/app/components/SEO";
import { generateDynamicSeo } from "@/lib/seo-config";
interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  category: string;
  subCategory?: string;
  quantity: number;
  quantityUnit: string;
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
          `${
            process.env.NEXT_PUBLIC_API_URL
          }/products/category/${encodeURIComponent(categoryName)}`,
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
  const seoData = generateDynamicSeo("category", category);
  if (loading) return <Loading />;

  return (
    <>
      <SEO dynamicType="category" dynamicArgs={[category]} />
      <div
        className={` min-h-screen w-full bg-gray-50 py-2 px-4 sm:px-6 lg:px-12`}
      >
        {/* Heading */}
        <h1 className="text-xl sm:text-xl font-extrabold mb-5 text-gray-900 tracking-normal text-center sm:text-left">
          Category:{" "}
          <span className="text-blue-500">{slugToName(category)}</span>
        </h1>

        {/* No Products */}
        {products.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500 text-lg font-medium">
              No products found in this category.
            </p>
          </div>
        ) : (
          /* Responsive Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all duration-500 ease-out hover:-translate-y-1"
              >
                {/* Image Section with In-Stock Badge */}
                <div className="relative w-full h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <Image
                    src={p.imageUrl || "/placeholder.png"}
                    alt={p.name}
                    fill
                    className="object-contain transition-transform duration-700 ease-out group-hover:scale-110"
                    quality={100}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority
                  />
                </div>

                {/* Product Info */}
                <div className="p-5">
                  {/* Product Name */}
                  <h2 className="font-semibold text-gray-800 text-base sm:text-lg line-clamp-1 group-hover:text-blue-600 transition-colors duration-300">
                    {p.name}
                  </h2>

                  {/* Category & Subcategory */}
                  <p className="text-sm text-gray-600 flex items-center gap-2 mt-2 capitalize font-medium">
                    {p.category}
                    {p.subCategory && (
                      <>
                        <Minus className="w-4 h-4 text-gray-500" />
                        {p.subCategory}
                      </>
                    )}
                  </p>

                  {/* City */}
                  <p className="text-sm text-gray-500 mt-1">{p.city}</p>

                  {/* Price & Quantity */}
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-lg sm:text-xl font-bold text-gray-900">
                      ₹{p.price.toLocaleString()}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                      Qty: {p.quantity.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CategoryPage;
