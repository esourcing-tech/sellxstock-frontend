"use client";
import Loading from "@/app/components/Loading/loading";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { apiGet } from "../../../lib/api";

interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  description?: string;
  specification?: string;
  quantity: number;
  quantityUnit: string;
  price: number;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  imageUrl?: string;
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await apiGet<Product>(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (!product) return <p className="text-center py-10">Product not found</p>;

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8 grid md:grid-cols-2 gap-10">
        {/* Left: Image */}
        <div className="flex flex-col items-center justify-center">
          <Image
            src={product.imageUrl || "/placeholder.png"}
            alt={product.name}
            width={600}
            height={400}
            className="rounded-lg shadow-md object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-extrabold mb-3 text-gray-800">
            {product.name}
          </h1>
          <p className="text-gray-700 mb-2 text-2xl font-bold uppercase tracking-wide">
            {product.category} → {product.subCategory}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-6 mb-6">
            {/* Quantity Selector */}
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-700">Quantity:</span>

              {/* - Button */}
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-500 hover:bg-gray-300 text-lg font-bold shadow-sm transition"
              >
                -
              </button>

              {/* Qty Display */}
              <span className="px-4 py-2 border rounded-md bg-white text-gray-800 font-semibold shadow-sm">
                {qty}
              </span>

              {/* + Button */}
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-500 hover:bg-gray-300 text-lg font-bold shadow-sm transition"
              >
                +
              </button>
              <span className="ml-2 text-gray-600">{product.quantityUnit}</span>
            </div>
          </div>

          {/* Price */}
          <p className="text-2xl font-bold text-green-700 mb-8">
            ₹{product.price.toLocaleString()} / {product.quantityUnit}
          </p>

          {/* Table Details */}
          <div className="overflow-x-auto">
            <table className="w-full border rounded-lg shadow-sm text-sm">
              <thead>
                <tr className="bg-green-600 text-white">
                  <th className="text-left px-4 py-2">Description</th>
                  <th className="text-left px-4 py-2">Details</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="hover:bg-gray-50">
                  <td className="border px-4 py-2">Category</td>
                  <td className="border px-4 py-2">
                    {product.category || "-"}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-4 py-2">SubCategory</td>
                  <td className="border px-4 py-2">
                    {product.subCategory || "-"}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-4 py-2">Quantity Unit</td>
                  <td className="border px-4 py-2">
                    {product.quantity} {product.quantityUnit}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-4 py-2">Address</td>
                  <td className="border px-4 py-2">{product.address || "-"}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-4 py-2">City</td>
                  <td className="border px-4 py-2">{product.city || "-"}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-4 py-2">State</td>
                  <td className="border px-4 py-2">{product.state || "-"}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-4 py-2">Country</td>
                  <td className="border px-4 py-2">
                    {product.country || "India"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Add Detailed Description */}
          {product.description && (
            <div className="mt-8 bg-gray-50 p-5 rounded-lg shadow-sm">
              <h2 className="font-bold text-lg mb-2 text-gray-800">
                Detailed Description
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}
          {/* Price Calculation */}
          <div className="mt-6 bg-white p-4 rounded-lg shadow-sm border text-center">
            <p className="text-lg font-semibold text-gray-800">
              ₹{product.price.toLocaleString()} × {qty} {product.quantityUnit} ={" "}
              <span className="text-green-700">
                ₹{(product.price * qty).toLocaleString()}
              </span>
            </p>
          </div>

          {/* Add to Cart Button */}
          <div className="mt-4">
            <button
              onClick={() =>
                alert(`Added ${qty} ${product.quantityUnit} to cart`)
              }
              className="w-full md:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition cursor-pointer flex items-center justify-center gap-2"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
