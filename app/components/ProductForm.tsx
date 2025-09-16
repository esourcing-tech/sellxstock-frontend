"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiPackage, FiTag, FiImage } from "react-icons/fi";
import Image from "next/image";
import { useFormik } from "formik";
import * as Yup from "yup";
import { categoryMap } from "../utils/categoryMap";
import toast from "react-hot-toast";
import { locationDataIndiaCity } from "@/utils/locationData";

type City = {
  id: number;
  name: string;
  lat: number;
  lng: number;
};

const validationSchema = Yup.object({
  companyName: Yup.string().required("Company name is required"),
  name: Yup.string().required("Product name is required"),
  category: Yup.string().required("Category is required"),
  subCategory: Yup.string().required("Sub-category is required"),
  specification: Yup.string().notRequired(),
  description: Yup.string().notRequired(),
  quantity: Yup.number()
    .typeError("Quantity must be a number")
    .required("Quantity is required"),
  quantityUnit: Yup.string().required("Quantity unit is required"),
  price: Yup.number()
    .typeError("Price must be a number")
    .required("Price is required"),
  city: Yup.string().required("City is required"),
  address: Yup.string().required("Address is required"),
  latitude: Yup.number().notRequired(),
  longitude: Yup.number().notRequired(),
image: Yup.mixed()
  .required("Image is required")
  .test("fileType", "Only image files are allowed", (value) => {
    if (!value) return false;

    const file = value as File; //  type narrowing
    return ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.type);
  }),


});


const ProductForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
 
  const formik = useFormik({
    initialValues: {
      companyName: "",
      name: "",
      category: "",
      subCategory: "",
      specification: "",
      description: "",
      quantity: "",
      quantityUnit: "",
      price: "",
      city: "",
      address: "",
      latitude: "",
      longitude: "",
      image: null as File | null,
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        let imageUrl = "";
        let imageKey = "";

        if (values.image) {
          // Step 1: Get presigned S3 URL from backend
          const presignedRes = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/products/upload-url`,
            {
              filename: values.image.name,
              contentType: values.image.type,
            }
          );

          const { uploadUrl, key, publicUrl } = presignedRes.data;

          // Step 2: Upload image to S3
          await axios.put(uploadUrl, values.image, {
            headers: { "Content-Type": values.image.type },
          });

          imageUrl = publicUrl;
          imageKey = key;
        }

        // Step 3: Send product data to backend
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/products`,
          {
            ...values,
            quantity: Number(values.quantity),
            price: Number(values.price),
            latitude: Number(values.latitude),
            longitude: Number(values.longitude),
            imageUrl,
            imageKey,
          }
        );

        

        if(res.status === 201) {
          onSuccess(); // Notify parent to refresh product list
        }
        toast.success("😊Product added successfully!");
        console.log("Product Response:", res.data);
        resetForm();
        setPreview(null);
      } catch (err) {
        console.error("Error:", err);
        setMessage("Failed to add product. Check server logs.");
      }
    },
  });
  
  //  Product details load karna
  // useEffect(() => {
  //   const fetchProduct = async () => {
  //     try {
  //       const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`);
  //       const data = res.data;

  //       formik.setValues({
  //         companyName: data.companyName || "",
  //         name: data.name || "",
  //         category: data.category || "",
  //         subCategory: data.subCategory || "",
  //         specification: data.specification || "",
  //         description: data.description || "",
  //         quantity: data.quantity || "",
  //         quantityUnit: data.quantityUnit || "",
  //         price: data.price || "",
  //         city: data.city || "",
  //         address: data.address || "",
  //         latitude: data.latitude || "",
  //         longitude: data.longitude || "",
  //         image: null,
  //       });

  //       if (data.imageUrl) {
  //         setPreview(data.imageUrl);
  //       }
  //     } catch (err) {
  //       console.error("Failed to fetch product:", err);
  //     }
  //   };

  //   fetchProduct();
  // }, [productId]);

        



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-10 font-sans">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={formik.handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-10 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6 tracking-wide">
          🛒 Add New Product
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
              <option value="">Select Unit</option>
              <option value="kg">kg</option>
              <option value="pcs">pcs</option>
              <option value="liters">liters</option>
              <option value="meters">meters</option>
              <option value="tons">tons</option>
            </select>
            {formik.touched.quantityUnit && formik.errors.quantityUnit && (
              <p className="text-red-500 text-sm">
                {formik.errors.quantityUnit}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Price (₹)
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
  );
};

export default ProductForm;
