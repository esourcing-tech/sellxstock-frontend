"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Loading from "@/app/components/Loading/loading";
import { Minus } from "lucide-react";
import axios from "axios";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  subCategory: string;
  city: string;
  slug:string;
}

// Helper: slug → Name (alloy-steel → Alloy Steel)
const slugToName = (slug: string) => {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const SubCategoryPage = () => {
  const { category, subcategory } = useParams<{
    category: string;
    subcategory: string;
  }>();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!category || !subcategory) return;

      try {
        const subCategoryName = slugToName(subcategory);

        // const res = await apiGet<Product[]>(
        //   `/products/category/${category}/${subCategoryName}`
        // );
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products/category/${category}/${subCategoryName}`, { headers: { "Cache-Control": "no-store" } });

        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, subcategory]);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen w-full bg-gray-100 p-4 sm:p-6">
      {/* Heading */}
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 text-gray-800 text-center sm:text-left">
        SubCategory: {slugToName(subcategory)}
      </h1>

      {/* No Products */}
      {products.length === 0 ? (
        <p className="text-center text-gray-600 text-base sm:text-lg">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-lg bg-white transition-transform hover:scale-105"
            >
              {/* Image */}
              <div className="relative w-full h-40 sm:h-48 md:h-56">
                <Image
                  src={product.imageUrl || "/placeholder.png"}
                  alt={product.name}
                  fill
                  className="object-contain rounded-md"
                />
              </div>

              {/* Content */}
              <div className="mt-3">
                <h2 className="font-semibold text-gray-800 text-base sm:text-lg truncate">
                  {product.name}
                </h2>

                <p className="text-sm sm:text-md text-gray-600 flex items-center gap-1">
                  {product.category}
                  <Minus className="w-4 h-4 inline text-gray-500" />
                  {product.subCategory}
                </p>

                <p className="text-sm sm:text-md text-gray-500">{product.city}</p>

                <p className="text-base sm:text-lg font-bold text-gray-800 mt-2">
                  ₹{product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubCategoryPage;
