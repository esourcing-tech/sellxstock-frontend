"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Loading from "@/app/components/Loading/loading";
import { apiGet } from "@/lib/api";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  subCategory: string;
}

const SubCategoryPage = () => {
  const { category, subcategory } = useParams<{
    category: string;
    subcategory?: string;
  }>();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!category) return;

    const fetchProducts = async () => {
      try {
        let res: Product[] = [];

        if (subcategory) {
          // ✅ subcategory route hit karega
          res = await apiGet<Product[]>(
            `/products/subcategory/${encodeURIComponent(subcategory)}`
          );
        } else {
          // ✅ category route hit karega
          res = await apiGet<Product[]>(
            `/products/category/${encodeURIComponent(category)}`
          );
        }

        setProducts(res || []);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, subcategory]);

  if (loading) return <Loading />;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        {subcategory ? `SubCategory: ${subcategory}` : `Category: ${category}`}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="border rounded-lg p-3 shadow hover:shadow-lg transition"
          >
            <div className="relative w-full h-40">
              <Image
                src={product.imageUrl || "/placeholder.png"}
                alt={product.name}
                fill
                className="object-cover rounded"
              />
            </div>
            <h2 className="mt-2 font-semibold">{product.name}</h2>
            <p className="text-sm text-gray-600">₹{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SubCategoryPage;
