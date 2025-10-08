"use client";
import Loading from "@/app/components/Loading/loading";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
// import { apiGet } from "../../../lib/api";
import EnquireForm from "@/app/components/EnquireForm";
import EditDeleteActions from "@/app/components/EditDeleteActions";
import axios from "axios";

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
    const fetchProduct = async (page = 1, limit = 10) => {
      try {
        const url = `${process.env.NEXT_PUBLIC_API_URL}/products?page=${page}&limit=${limit}`;
        const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // Remove Cache-Control if causing CORS issues
      },
      // credentials: "include" // use only if your backend needs cookies/auth
    });
        const data = await response.json();
        setProduct(data); // axios automatically parses JSON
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

  //  Agar "edit=true" query hai, to sirf EnquireForm show karo

  return (
    <div className="bg-gray-100 min-h-screen py-6 sm:py-10 px-3 sm:px-6">
      <div className="absolute  right-4">
        <EditDeleteActions productId={id as string} />
      </div>
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {/* Left: Image */}
        <div className="flex  items-center justify-center">
          <Image
            src={product.imageUrl || "/placeholder.png"}
            alt={product.name}
            width={600}
            height={400}
            className="rounded-lg shadow-md object-cover hover:scale-105 transition-transform duration-300 sm:max-h-[450px] md:max-h-[500px]"
          />
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mb-3 text-gray-800">
            {product.name}
          </h1>
          <p className="text-lg sm:text-xl mb-2 font-semibold uppercase tracking-wide text-gray-600">
            {product.category} → {product.subCategory}
          </p>

          {/* Price */}
          <p className="text-xl sm:text-2xl font-bold text-green-700 mb-6">
            ₹{product.price.toLocaleString()} / {product.quantityUnit}
          </p>

          {/* Table Details */}
          <div className="overflow-x-auto">
            <table className="w-full border rounded-lg shadow-sm text-sm sm:text-base">
              <thead>
                <tr className="bg-green-600 text-white">
                  <th className="text-left px-3 sm:px-4 py-2">Description</th>
                  <th className="text-left px-3 sm:px-4 py-2">Details</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="hover:bg-gray-50">
                  <td className="border px-3 sm:px-4 py-2">Category</td>
                  <td className="border px-3 sm:px-4 py-2">
                    {product.category || "-"}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-3 sm:px-4 py-2">SubCategory</td>
                  <td className="border px-3 sm:px-4 py-2">
                    {product.subCategory || "-"}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-3 sm:px-4 py-2">Quantity Unit</td>
                  <td className="border px-3 sm:px-4 py-2">
                    {product.quantity} {product.quantityUnit}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-3 sm:px-4 py-2">Price</td>
                  <td className="border px-3 sm:px-4 py-2">
                    {product.price || " "}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-3 sm:px-4 py-2">City</td>
                  <td className="border px-3 sm:px-4 py-2">
                    {product.city || "-"}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border px-3 sm:px-4 py-2">Country</td>
                  <td className="border px-3 sm:px-4 py-2">
                    {product.country || "India"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Add Detailed Description */}
          {product.description && (
            <div className="mt-6 sm:mt-8 bg-gray-50 p-3 sm:p-5 rounded-lg shadow-sm">
              <h2 className="font-bold text-lg sm:text-xl md:text-2xl mb-2 sm:mb-3 text-gray-800">
                Detailed Description
              </h2>
              <p className="text-gray-700 leading-relaxed break-words whitespace-pre-line text-sm sm:text-base md:text-lg">
                {product.description}
              </p>
            </div>
          )}

          {/* Price Calculation */}
          {/* <div className="mt-6 bg-white p-4 rounded-lg shadow-sm border text-center">
            <p className="text-lg font-semibold text-gray-800">
              ₹{product.price.toLocaleString()} × {qty} {product.quantityUnit} ={" "}
              <span className="text-green-700">
                ₹{(product.price * qty).toLocaleString()}
              </span>
            </p>
          </div> */}

          {/* Add to Cart Button */}
          {/* <div className="mt-4">
            <button
              onClick={() =>
                alert(`Added ${qty} ${product.quantityUnit} to cart`)
              }
              className="w-full md:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition cursor-pointer flex items-center justify-center gap-2"
            >
              Add to Cart
            </button>
          </div> */}
        </div>
      </div>
      {/* Enquiry Form */}
      <div className="max-w-6xl mx-auto mt-6 sm:mt-10">
        <EnquireForm productId={id as string} />
      </div>
    </div>
  );
}
