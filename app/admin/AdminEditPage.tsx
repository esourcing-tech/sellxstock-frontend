"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiPackage, FiImage } from "react-icons/fi";
import { locationDataIndiaCity } from "@/utils/locationData";
import { categoryMap } from "@/app/utils/categoryMap";
import toast from "react-hot-toast";
import Head from "next/head";

export interface City {
  name: string;
  lat: number;
  lng: number;
}
interface Product {
  id: string;
  slug: string;
  name: string;
  companyName?: string;
  category?: string;
  subCategory?: string;
  description?: string;
  quantity?: number;
  quantityUnit?: string;
  price: number;
  city?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  image?: File | string;
  imageUrl?: string;
  imageKey?: string;
}

export default function AdminEditPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get("edit");

  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [productSlug, setProductSlug] = useState<string>("");

  // Formik setup
  const formik = useFormik<Product>({
    initialValues: {
      id: "",
      slug: "",
      name: "",
      companyName: "",
      category: "",
      subCategory: "",
      description: "",
      quantity: 0,
      quantityUnit: "",
      price: 0,
      city: "",
      address: "",
      latitude: 0,
      longitude: 0,
      image: "",
      imageUrl: "",
      imageKey: ""
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Product name is required"),
      companyName: Yup.string().required("Company name is required"),
      category: Yup.string().required("Category is required"),
      subCategory: Yup.string().required("Subcategory is required"),
      price: Yup.number().required("Price is required").min(1, "Invalid price"),
      city: Yup.string().required("City is required"),
      address: Yup.string().required("Address is required"),
    }),
    
    onSubmit: async (values) => {
      try {
        let imageUrl = values.imageUrl;
        let imageKey = values.imageKey;

        // If new image is selected, upload to S3
        if (values.image instanceof File) {
          const uploadRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/upload-url`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              filename: values.image.name,
              contentType: values.image.type,
            }),
          });

          if (!uploadRes.ok) throw new Error("Image upload failed");
          
          const { uploadUrl, key, publicUrl } = await uploadRes.json();

          const uploadResult = await fetch(uploadUrl, {
            method: "PUT",
            headers: { "Content-Type": values.image.type },
            body: values.image,
          });

          if (!uploadResult.ok) throw new Error("S3 upload failed");

          imageUrl = publicUrl;
          imageKey = key;
        }

        // Prepare payload
        const payload = {
          name: values.name,
          companyName: values.companyName,
          category: values.category,
          subCategory: values.subCategory,
          description: values.description,
          quantity: Number(values.quantity) || 0,
          quantityUnit: values.quantityUnit,
          price: Number(values.price) || 0,
          city: values.city,
          address: values.address,
          latitude: Number(values.latitude) || 0,
          longitude: Number(values.longitude) || 0,
          imageUrl: imageUrl,
          imageKey: imageKey,
        };

        console.log('Updating product with slug:', productSlug);
        console.log('Payload:', payload);

        // Use the product slug for the update
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${productSlug}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Update failed");
        }

        const updatedProduct = await res.json();
        console.log('Updated product:', updatedProduct);

        toast.success("✅ Product updated successfully!");
        
        // Redirect to admin page
        router.push("/admin");
        router.refresh();
      } catch (err) {
        console.error("Update error:", err);
        toast.error(`❌ ${"Update failed!"}`);
      }
    }
  });

  // Fetch product data
  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        console.log('Fetching product with ID:', productId);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`
        );
        
        if (!res.ok) {
          throw new Error(`Failed to fetch product: ${res.status}`);
        }
        
        const data = await res.json();
        console.log('Fetched product data:', data);
        
        // Set form values
        formik.setValues({
          id: data.id || "",
          slug: data.slug || "",
          name: data.name || "",
          companyName: data.companyName || "",
          category: data.category || "",
          subCategory: data.subCategory || "",
          description: data.description || "",
          quantity: data.quantity ?? 0,
          quantityUnit: data.quantityUnit || "",
          price: data.price ?? 0,
          city: data.city || "",
          address: data.address || "",
          latitude: data.latitude ?? 0,
          longitude: data.longitude ?? 0,
          image: "",
          imageUrl: data.imageUrl || "",
          imageKey: data.imageKey || ""
        });

        // Store slug for API calls
        setProductSlug(data.slug || data.id);

        // Set preview image
        if (data.imageUrl) {
          setPreview(`${data.imageUrl}?t=${Date.now()}`);
        } else if (data.imageKey) {
          setPreview(`https://sellstock.s3.ap-south-1.amazonaws.com/${data.imageKey}?t=${Date.now()}`);
        }

      } catch (err) {
        console.error('Fetch error:', err);
        toast.error(`😫 ${ "Product not found!"}`);
        router.push("/admin");
      }
    };

    fetchProduct();
  }, [productId]);


  return (
    <>
    <Head>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-10 font-sans">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={formik.handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-10 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6 tracking-wide">
          ✏️ Edit Product
        </h2>

        {/* Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Product Name
            </label>
            <div className="relative">
              <FiPackage className="absolute left-3 top-3 text-gray-500" />
              <input
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter product name"
                className="w-full pl-10 pr-3 py-2 border border-blue-400 rounded-lg text-gray-800"
              />
            </div>
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm">{formik.errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Company Name
            </label>
            <input
              name="companyName"
              value={formik.values.companyName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter company name"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            />
            {formik.touched.companyName && formik.errors.companyName && (
              <p className="text-red-500 text-sm">
                {formik.errors.companyName}
              </p>
            )}
          </div>

          {/* Category Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 ">
              Category
            </label>
            <select
              name="category"
              value={formik.values.category}
              onChange={(e) => {
                formik.setFieldValue("category", e.target.value);
                formik.setFieldValue("subCategory", ""); // reset subCategory jab category change ho
              }}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg cursor-pointer"
            >
              <option value="">Select Category</option>
              {Object.keys(categoryMap).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {formik.touched.category && formik.errors.category && (
              <p className="text-red-500 text-sm">{formik.errors.category}</p>
            )}
          </div>

          {/* SubCategory Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Sub Category
            </label>
            <select
              name="subCategory"
              value={formik.values.subCategory}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg cursor-pointer"
              disabled={!formik.values.category} // jab tak category select na ho tab disable
            >
              <option value="">Select Sub Category</option>
              {formik.values.category &&
                categoryMap[formik.values.category]?.map((sub: string) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
            </select>
            {formik.touched.subCategory && formik.errors.subCategory && (
              <p className="text-red-500 text-sm">
                {formik.errors.subCategory}
              </p>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Product Description"
            className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            rows={3}
          />
          {formik.touched.description && formik.errors.description && (
            <p className="text-red-500 text-sm">{formik.errors.description}</p>
          )}
        </div>

        {/* Quantity, Unit, Price */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Quantity
            </label>
            <input
              name="quantity"
              type="number"
              value={formik.values.quantity}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Quantity"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            />
            {formik.touched.quantity && formik.errors.quantity && (
              <p className="text-red-500 text-sm">{formik.errors.quantity}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Unit 
            </label>
            <select
              name="quantityUnit"
              value={formik.values.quantityUnit}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700 cursor-pointer"
            >
              <option value="" className="text-gray-500">Select Unit</option>
              <option value="kg" className="text-gray-900">kg</option>
              <option value="pcs" className="text-gray-900">pcs</option>
              <option value="liters" className="text-gray-900">liters</option>
              <option value="meters" className="text-gray-900">meters</option>
              <option value="tons" className="text-gray-900">tons</option>
              <option value="cubic meters" className="text-gray-900">cubic meters</option>
              <option value="square meters" className="text-gray-900">square meters</option>
              <option value="square meters" className="text-gray-900">square meters</option>
              <option value="Metric Tonnes" className="text-gray-900"> Metric Tonnes</option>
              <option value="NOS" className="text-gray-900">NOS</option>
            </select>
            {formik.touched.quantityUnit && formik.errors.quantityUnit && (
              <p className="text-red-500 text-sm">
                {formik.errors.quantityUnit}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Unit Price (₹)
            </label>
            <input
              name="price"
              type="number"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Price"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            />
            {formik.touched.price && formik.errors.price && (
              <p className="text-red-500 text-sm">{formik.errors.price}</p>
            )}
          </div>
        </div>

        {/* City, Address */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              City
            </label>
            <input
              name="city"
              value={formik.values.city}
              onChange={(e) => {
                const cityName = e.target.value;
                formik.setFieldValue("city", cityName);

                // Maharashtra city list se find karo
                const cityData = locationDataIndiaCity.find(
                  (c: City) => c.name.toLowerCase() === cityName.toLowerCase()
                );

                if (cityData) {
                  formik.setFieldValue("latitude", cityData.lat);
                  formik.setFieldValue("longitude", cityData.lng);
                }
              }}
              onBlur={formik.handleBlur}
              placeholder="City"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            />
            {formik.touched.city && formik.errors.city && (
              <p className="text-red-500 text-sm">{formik.errors.city}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Address
            </label>
            <input
              name="address"
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Full Address"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            />
            {formik.touched.address && formik.errors.address && (
              <p className="text-red-500 text-sm">{formik.errors.address}</p>
            )}
          </div>
        </div>

        {/* Latitude & Longitude */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Latitude
            </label>
            <input
              name="latitude"
              type="number"
              value={formik.values.latitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter latitude"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            />
            {formik.touched.latitude && formik.errors.latitude && (
              <p className="text-red-500 text-sm">{formik.errors.latitude}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Longitude
            </label>
            <input
              name="longitude"
              type="number"
              value={formik.values.longitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter longitude"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-700"
            />
            {formik.touched.longitude && formik.errors.longitude && (
              <p className="text-red-500 text-sm">{formik.errors.longitude}</p>
            )}
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Upload Image
          </label>
          <div className="flex items-center gap-2">
            <FiImage className="text-2xl text-gray-600 hover:text-gray-800" />
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => {
                const file = e.currentTarget.files?.[0] || null;
                formik.setFieldValue("image", file);
                if (file) setPreview(URL.createObjectURL(file));
              }}
              className="border border-blue-400 p-2 rounded-lg text-gray-700 cursor-pointer"
            />
            {formik.touched.image && formik.errors.image && (
              <p className="text-red-500 text-sm">{formik.errors.image}</p>
            )}
          </div>
          {preview && (
            <div className="mt-3">
              <Image
                src={preview}
                alt="Preview"
                width={150}
                height={150}
                className="rounded-lg shadow"
              />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md cursor-pointer"
        >
          Submit
        </motion.button>

        {message && (
          <p
            className={`mt-4 text-center font-medium ${
              message.includes("success") ? "text-green-500" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </motion.form>
    </div>
    </>
  );
}
