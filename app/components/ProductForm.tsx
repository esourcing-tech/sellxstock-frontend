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

      const file = value as File;
      return ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(
        file.type
      );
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

        if (res.status === 201) {
          onSuccess();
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

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-10 font-sans">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={formik.handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-10 space-y-6"
      >
        {/* Header - text-gray-900 applied */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6 tracking-wide">
          🛒 Add New Product
        </h2>

        {/* Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Product Name
            </label>
            <div className="relative">
              <FiPackage className="absolute left-3 top-3 text-gray-900" />
              <input
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter product name"
                className="w-full pl-10 pr-3 py-2 border border-blue-400 rounded-lg text-gray-900 placeholder-gray-500"
              />
            </div>
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm">{formik.errors.name}</p>
            )}
          </div>

          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Company Name
            </label>
            <input
              name="companyName"
              value={formik.values.companyName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter company name"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            />
            {formik.touched.companyName && formik.errors.companyName && (
              <p className="text-red-500 text-sm">
                {formik.errors.companyName}
              </p>
            )}
          </div>

          {/* Category Field */}
          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Category
            </label>
            <select
              name="category"
              value={formik.values.category}
              onChange={(e) => {
                formik.setFieldValue("category", e.target.value);
                formik.setFieldValue("subCategory", "");
              }}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg cursor-pointer text-gray-900"
            >
              <option value="" className="text-gray-500">
                Select Category
              </option>
              {Object.keys(categoryMap).map((cat) => (
                <option key={cat} value={cat} className="text-gray-900">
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
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Sub Category
            </label>
            <select
              name="subCategory"
              value={formik.values.subCategory}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg cursor-pointer text-gray-900"
              disabled={!formik.values.category}
            >
              <option value="" className="text-gray-500">
                Select Sub Category
              </option>
              {formik.values.category &&
                categoryMap[formik.values.category]?.map((sub: string) => (
                  <option key={sub} value={sub} className="text-gray-900">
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
          {/* Label - text-gray-900 applied */}
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Product Description"
            className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            rows={3}
          />
          {formik.touched.description && formik.errors.description && (
            <p className="text-red-500 text-sm">{formik.errors.description}</p>
          )}
        </div>

        {/* Quantity, Unit, Price */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Quantity
            </label>
            <input
              name="quantity"
              type="number"
              value={formik.values.quantity}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Quantity"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            />
            {formik.touched.quantity && formik.errors.quantity && (
              <p className="text-red-500 text-sm">{formik.errors.quantity}</p>
            )}
          </div>

          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Unit
            </label>
            <select
              name="quantityUnit"
              value={formik.values.quantityUnit}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 cursor-pointer"
            >
              <option value="" className="text-gray-500">
                Select Unit
              </option>
              <option value="kg" className="text-gray-900">
                kg
              </option>
              <option value="pcs" className="text-gray-900">
                pcs
              </option>
              <option value="liters" className="text-gray-900">
                liters
              </option>
              <option value="meters" className="text-gray-900">
                meters
              </option>
              <option value="tons" className="text-gray-900">
                tons
              </option>
            </select>
            {formik.touched.quantityUnit && formik.errors.quantityUnit && (
              <p className="text-red-500 text-sm">
                {formik.errors.quantityUnit}
              </p>
            )}
          </div>

          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Price (₹)
            </label>
            <input
              name="price"
              type="number"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Price"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            />
            {formik.touched.price && formik.errors.price && (
              <p className="text-red-500 text-sm">{formik.errors.price}</p>
            )}
          </div>
        </div>

        {/* City, Address */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              City
            </label>
            <input
              name="city"
              value={formik.values.city}
              onChange={(e) => {
                const cityName = e.target.value;
                formik.setFieldValue("city", cityName);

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
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            />
            {formik.touched.city && formik.errors.city && (
              <p className="text-red-500 text-sm">{formik.errors.city}</p>
            )}
          </div>

          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Address
            </label>
            <input
              name="address"
              value={formik.values.address}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Full Address"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            />
            {formik.touched.address && formik.errors.address && (
              <p className="text-red-500 text-sm">{formik.errors.address}</p>
            )}
          </div>
        </div>

        {/* Latitude & Longitude */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Latitude
            </label>
            <input
              name="latitude"
              type="number"
              value={formik.values.latitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter latitude"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            />
            {formik.touched.latitude && formik.errors.latitude && (
              <p className="text-red-500 text-sm">{formik.errors.latitude}</p>
            )}
          </div>

          <div>
            {/* Label - text-gray-900 applied */}
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Longitude
            </label>
            <input
              name="longitude"
              type="number"
              value={formik.values.longitude}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter longitude"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500"
            />
            {formik.touched.longitude && formik.errors.longitude && (
              <p className="text-red-500 text-sm">{formik.errors.longitude}</p>
            )}
          </div>
        </div>

        {/* Image Upload */}
        <div className="w-full max-w-md sm:max-w-lg md:max-w-2xl mx-auto px-3">
          {/* Label */}
          <label className="block text-sm sm:text-base font-semibold text-gray-900 mb-2">
            Upload Image
          </label>

          {/* Input section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <FiImage className="text-2xl sm:text-3xl text-gray-900" />

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) => {
                  const file = e.currentTarget.files?.[0] || null;
                  formik.setFieldValue("image", file);
                  if (file) setPreview(URL.createObjectURL(file));
                }}
                className="border border-blue-400 p-2 sm:p-3 rounded-lg text-gray-900 cursor-pointer w-full sm:w-auto"
              />
            </div>

            {/* Error Message */}
            {formik.touched.image && formik.errors.image && (
              <p className="text-red-500 text-sm mt-1 sm:mt-0">
                {formik.errors.image}
              </p>
            )}
          </div>

          {/* Image Preview */}
          {preview && (
            <div className="mt-4 flex justify-center sm:justify-start">
              <Image
                src={preview}
                alt="Preview"
                width={150}
                height={150}
                className="rounded-lg shadow-md object-cover w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48"
              />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md cursor-pointer hover:bg-blue-700 transition-colors"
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
