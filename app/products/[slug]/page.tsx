"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import Loading from "@/app/components/Loading/loading";
import EnquireForm from "@/app/components/EnquireForm";
import EditDeleteActions from "@/app/components/EditDeleteActions";
import AdminEditIcon from "@/app/components/AdminEditIcon";
import Link from "next/link";
import { FiTag } from "react-icons/fi";
import SEO from "@/app/components/SEO";

interface Product {
  id: string;
  name: string;
  slug: string;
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

// Helper: Convert name to URL slug (Mild Steel → mild-steel)
const nameToSlug = (name: string) => {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "");
};

export default function ProductDetailPage() {
  const { slug } = useParams(); // ✅ must match folder name
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  console.log(slug, "slug");

  useEffect(() => {
    if (!slug) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const url = `${process.env.NEXT_PUBLIC_API_URL}/products/${slug}`;
        const { data } = await axios.get(url);
        console.log("eeee", url);
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product by slug:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) return <Loading />;
  if (!product)
    return <p className="text-center py-10 text-gray-700">Product not found</p>;
  if (!slug) return <p>Loading...</p>;
  // Convert category and subCategory to URL slugs
  const categorySlug = nameToSlug(product.category);
  const subCategorySlug = nameToSlug(product.subCategory);

  const slugString = Array.isArray(slug) ? slug[0] : slug;

  return (
    <>
      {slugString && <SEO dynamicType="slug" dynamicArgs={[slugString]} />}
      <div className="bg-gray-100 min-h-screen py-6 sm:py-10 px-3 sm:px-6 relative">
        <div className="absolute right-4 top-4">
          <AdminEditIcon>
            <EditDeleteActions productId={product.id} />
          </AdminEditIcon>
        </div>

        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {/* LEFT SIDE IMAGE — 30% BIGGER */}
          <div className="flex items-center justify-center">
            <Image
              src={product.imageUrl || "/placeholder.png"}
              alt={product.name}
              width={650}
              height={500}
              className="rounded-lg shadow-md object-cover hover:scale-105 transition-transform duration-300 sm:max-h-[550px] md:max-h-[620px]"
            />
          </div>

          {/* RIGHT SIDE CONTENT — COMPRESSED */}
          <div className="flex flex-col gap-3">
            {/* Smaller Product Name */}
            <h1 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 leading-tight whitespace-nowrap overflow-hidden text-ellipsis ">
              {product.name}
            </h1>

            {/* Category Breadcrumb */}
            <p className="text-base sm:text-lg font-semibold uppercase tracking-wide text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis ">
              <Link
                href={`/products/category/${categorySlug}`}
                className="text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1"
              >
                <FiTag className="text-xs" />
                {product.category}
              </Link>
              <span className="text-gray-400 mx-1">→</span>
              <Link
                href={`/products/category/${categorySlug}/${subCategorySlug}`}
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                {product.subCategory}
              </Link>
            </p>

            {/* Price + Button */}
            <div className="flex items-center justify-between p-5 rounded-xl">
              {/* PRICE SECTION */}
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-semibold text-gray-700 tracking-wide">
                  Unit Price
                </span>

                <p className="text-lg sm:text-2xl font-extrabold text-green-600 flex items-center gap-1 flex-wrap">
                  ₹{product.price.toLocaleString()}
                  <span className="text-sm md:text-base font-semibold text-green-600">
                    / {product.quantityUnit}
                  </span>
                </p>
              </div>

              {/* BUTTON */}
              <EnquireForm
                productId={product.id}
                slug={product.slug}
                showWhatsapp={false}
                variant="inline"
              />
            </div>

            {/* Product Table */}
            <div className="overflow-x-auto">
              <table className="w-full border rounded-lg shadow-sm text-xs sm:text-sm">
                <thead>
                  <tr className="bg-green-600 text-white">
                    <th className="text-left px-3 py-2">Description</th>
                    <th className="text-left px-3 py-2">Details</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="hover:bg-gray-50">
                    <td className="border px-3 py-1.5">Category</td>
                    <td className="border px-3 py-1.5">{product.category}</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border px-3 py-1.5">SubCategory</td>
                    <td className="border px-3 py-1.5">
                      {product.subCategory}
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border px-3 py-1.5">Quantity</td>
                    <td className="border px-3 py-1.5">
                      {product.quantity} {product.quantityUnit}
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border px-3 py-1.5">Unit Price</td>
                    <td className="border px-3 py-1.5">₹{product.price}</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border px-3 py-1.5">City</td>
                    <td className="border px-3 py-1.5">
                      {product.city || "-"}
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border px-3 py-1.5">Country</td>
                    <td className="border px-3 py-1.5">
                      {product.country || "India"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Smaller Description — NO "READ MORE" */}
            {product.description && (
              <div className="mt-2 bg-gray-50 p-3 rounded-lg shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">
                  Detailed Description
                </h2>

                {/* SMALLER Description Text */}
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-6 sm:mt-10">
          <EnquireForm
            productId={product.id}
            slug={product.slug}
            variant="floating"
          />
        </div>
      </div>
    </>
  );
}
