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
imageUrl?: string;
category: string;
subCategory?: string;
}

const CategoryPage = () => {
const { category } = useParams<{ category: string }>();
const [products, setProducts] = useState<Product[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
 if (!category) return;
 const fetchProducts = async () => {
   try {
     const res = await apiGet<{ items: Product[] }>(
       `/products/category/${encodeURIComponent(category)}`
     );
     setProducts(res?.items || []); 
   } catch (err) {
     console.error("Error fetching category products:", err);
   } finally {
     setLoading(false);
   }
 };
 fetchProducts();
}, [category]);

if (loading) return <Loading />;

return (
 <div className="p-6">
   <h1 className="text-2xl font-bold mb-4">Category: {category}</h1>
   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
     {products.map((p) => (
       <Link
         key={p.id}
         href={`/products/${p.id}`}
         className="border rounded-lg p-3 shadow hover:shadow-lg"
       >
         <div className="relative w-full h-40">
           <Image
             src={p.imageUrl || "/placeholder.png"}
             alt={p.name}
             fill
             className="object-cover rounded"
           />
         </div>
         <h2 className="mt-2 font-semibold">{p.name}</h2>
         <p className="text-sm text-gray-600">₹{p.price}</p>
       </Link>
     ))}
   </div>
 </div>
);
};

export default CategoryPage;
