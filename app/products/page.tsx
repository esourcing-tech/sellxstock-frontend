"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

interface Product {
  productId: string;
  name: string;
  category: string;
  subCategory: string;
  description?: string;
  specification?: string;
  quantity: number;
  quantityUnit: string;
  price: number;
  imageUrl?: string;
}

export default function ProductsPage() {
  const { category, subcategory } = useParams(); // dynamic route se params
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = `${process.env.NEXT_PUBLIC_API_URL}/products?category=${encodeURIComponent(
          category as string
        )}`;

        if (subcategory) {
          url += `&subCategory=${encodeURIComponent(subcategory as string)}`;
        }

        const res = await fetch(url);
        const data = await res.json();

        setProducts(data.items || []);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, subcategory]);

  if (loading) return <p className="p-6">Loading...</p>;

  if (products.length === 0)
    return <p className="p-6">No products found for {subcategory || category}</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 p-6">
      {products.map((product) => (
        <div
          key={product.productId}
          className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition"
        >
          {product.imageUrl && (
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={200}
              height={150}
              className="rounded-md object-cover w-full h-40"
            />
          )}
          <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.category}</p>
          {product.subCategory && (
            <p className="text-sm text-gray-500">{product.subCategory}</p>
          )}
          <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}
