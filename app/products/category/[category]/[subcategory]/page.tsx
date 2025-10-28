"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Loading from "@/app/components/Loading/loading";
import { Minus, MapPin } from "lucide-react";
import axios from "axios";
import SEO from "@/app/components/SEO";
import { generateDynamicSeo } from "@/lib/seo-config";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  subCategory: string;
  quantity: number;
  quantityUnit: string;
  city: string;
  slug: string;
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
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/products/category/${category}/${subCategoryName}`,
          { headers: { "Cache-Control": "no-store" } }
        );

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
    <>
      <SEO dynamicType="subcategory" dynamicArgs={[category, subcategory]} />
      <div className="min-h-screen w-full bg-gray-50 py-2 px-4 sm:px-6 lg:px-12">
        {/* Page Header */}
        <h1 className="text-xl sm:text-xl font-extrabold mb-5 text-gray-900 tracking-normal text-center sm:text-left">
          Subcategory:{" "}
          <span className="text-blue-500">{slugToName(subcategory)}</span>
        </h1>

        {/* No Product Found */}
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Image
              src="/no-products.svg"
              alt="No products found"
              width={200}
              height={200}
              className="opacity-80"
            />
            <p className="text-gray-500 text-lg mt-4">
              No products found in this subcategory.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Product Image */}
                <div className="relative w-full h-52 sm:h-60 bg-gray-100 rounded-t-2xl overflow-hidden">
                  <Image
                    src={product.imageUrl || "/placeholder.png"}
                    alt={product.name}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>

                {/* Product Info */}
                <div className="p-4 sm:p-5">
                  <h2 className="font-semibold text-gray-900 text-base sm:text-lg line-clamp-1 group-hover:text-blue-600 transition-colors duration-200">
                    {product.name}
                  </h2>

                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    {product.category}
                    {product.subCategory && (
                      <>
                        <Minus className="w-4 h-4 text-gray-400" />
                        {product.subCategory}
                      </>
                    )}
                  </p>

                  <div className="flex items-center text-gray-500 text-sm mt-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {product.city}
                  </div>

                  {/* Price & Quantity */}
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-lg sm:text-xl font-bold text-gray-900">
                      ₹{product.price.toLocaleString()}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                      Qty: {product.quantity.toLocaleString()}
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

export default SubCategoryPage;
