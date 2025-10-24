"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiPackage, FiTag, FiImage, FiMapPin } from "react-icons/fi";
import Image from "next/image";
import { useFormik } from "formik";
import * as Yup from "yup";
import { categoryMap } from "../utils/categoryMap";
import toast from "react-hot-toast";
import { locationDataIndiaCity } from "@/utils/locationData";
import SEO from "./SEO";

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
    .min(1, "Quantity must be at least 1")
    .required("Quantity is required"),
  quantityUnit: Yup.string().required("Quantity unit is required"),
  price: Yup.number()
    .typeError("Price must be a number")
    .min(1, "Price must be at least 1")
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
      return ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.type);
    })
    .test("fileSize", "File size too large (max 5MB)", (value) => {
      if (!value) return false;
      const file = value as File;
      return file.size <= 5 * 1024 * 1024; // 5MB
    }),
});

const ProductForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Location detection function
  const handleDetectLocation = async () => {
    // Reset previous errors
    setLocationError(null);

    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by this browser.");
      return;
    }

    setIsDetectingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          console.log('Detected coordinates:', latitude, longitude);
          
          // Get address using OpenStreetMap (FREE)
          await handleReverseGeocode(latitude, longitude);
          
        } catch (error) {
          console.error('Location processing error:', error);
          toast.error('Location detected but address fetch failed. Please enter address manually.');
        } finally {
          setIsDetectingLocation(false);
        }
      },
      (error) => {
        setIsDetectingLocation(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            toast.error("Location access denied. Please allow location permission in browser settings.");
            break;
          case error.POSITION_UNAVAILABLE:
            toast.error("Location information unavailable. Please check your connection.");
            break;
          case error.TIMEOUT:
            toast.error("Location request timed out. Please try again.");
            break;
          default:
            toast.error("Failed to detect location. Please try again.");
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000, // 15 seconds
        maximumAge: 60000 // 1 minute cache
      }
    );
  };

  const handleReverseGeocode = async (latitude: number, longitude: number) => {
    try {
      // OpenStreetMap Nominatim API (FREE, no API key needed)
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
      );

      console.log('OpenStreetMap API Response:', response.data);

      if (response.data && response.data.display_name) {
        const address = response.data.display_name;
        const city = response.data.address?.city || 
                    response.data.address?.town || 
                    response.data.address?.village ||
                    response.data.address?.county ||
                    response.data.address?.state ||
                    "Unknown City";
        
        // Form fields me values set karen using formik
        formik.setFieldValue('address', address);
        formik.setFieldValue('latitude', latitude.toString());
        formik.setFieldValue('longitude', longitude.toString());
        formik.setFieldValue('city', city);
        
        toast.success(`📍 Location detected: ${city}`);
      } else {
        throw new Error('No address found in response');
      }
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      
      // Fallback: At least save coordinates
      formik.setFieldValue('latitude', latitude.toString());
      formik.setFieldValue('longitude', longitude.toString());
      
      toast.error('Address detection failed, but coordinates are saved. Please enter address manually.');
    }
  };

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
      if (isSubmitting) return;
      
      setIsSubmitting(true);
      setMessage("");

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
            latitude: values.latitude ? Number(values.latitude) : undefined,
            longitude: values.longitude ? Number(values.longitude) : undefined,
            imageUrl,
            imageKey,
          }
        );

        if (res.status === 201) {
          toast.success("😊 Product added successfully!");
          console.log("Product Response:", res.data);
          
          setTimeout(() => {
            resetForm();
            setPreview(null);
            if (onSuccess) onSuccess();
          }, 500);
        }
      } catch (err) {
        console.error("Error:", err);
        const errorMessage = "Failed to add product. Please try again.";
        setMessage(errorMessage);
        toast.error(`❌ ${errorMessage || "Something went wrong"}`);

      } finally {
        setIsSubmitting(false);
      }
    },
  });

  // Handle image change with better preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0] || null;
    
    if (file) {
      const validTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
      if (!validTypes.includes(file.type)) {
        toast.error(" Please select a valid image file (JPEG, PNG, JPG, WEBP)");
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        toast.error("Image size should be less than 10MB");
        return;
      }

      formik.setFieldValue("image", file);
      
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }
  };

  return (
    <>
    <SEO page='form' />
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-10 font-sans">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={formik.handleSubmit}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 md:p-10 space-y-6"
      >
        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-6 tracking-wide">
          🛒 Add New Product
        </h2>

        {/* Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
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
                className="w-full pl-10 pr-3 py-2 border border-blue-400 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
            </div>
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Company Name
            </label>
            <input
              name="companyName"
              value={formik.values.companyName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter company name"
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isSubmitting}
            />
            {formik.touched.companyName && formik.errors.companyName && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.companyName}</p>
            )}
          </div>

          {/* Category Field */}
          <div>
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
              className="w-full border border-blue-400 p-2 rounded-lg cursor-pointer text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isSubmitting}
            >
              <option value="" className="text-gray-500">Select Category</option>
              {Object.keys(categoryMap).map((cat) => (
                <option key={cat} value={cat} className="text-gray-900">{cat}</option>
              ))}
            </select>
            {formik.touched.category && formik.errors.category && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.category}</p>
            )}
          </div>

          {/* SubCategory Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Sub Category
            </label>
            <select
              name="subCategory"
              value={formik.values.subCategory}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg cursor-pointer text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={!formik.values.category || isSubmitting}
            >
              <option value="" className="text-gray-500">Select Sub Category</option>
              {formik.values.category &&
                categoryMap[formik.values.category]?.map((sub: string) => (
                  <option key={sub} value={sub} className="text-gray-900">{sub}</option>
                ))}
            </select>
            {formik.touched.subCategory && formik.errors.subCategory && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.subCategory}</p>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Product Description"
            className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            disabled={isSubmitting}
          />
          {formik.touched.description && formik.errors.description && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.description}</p>
          )}
        </div>

        {/* Quantity, Unit, Price */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div>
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
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isSubmitting}
            />
            {formik.touched.quantity && formik.errors.quantity && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.quantity}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Unit
            </label>
            <select
              name="quantityUnit"
              value={formik.values.quantityUnit}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isSubmitting}
            >
              <option value="" className="text-gray-500">Select Unit</option>
              <option value="kg" className="text-gray-900">kg</option>
              <option value="pcs" className="text-gray-900">pcs</option>
              <option value="liters" className="text-gray-900">liters</option>
              <option value="meters" className="text-gray-900">meters</option>
              <option value="tons" className="text-gray-900">tons</option>
              <option value="cubic meters" className="text-gray-900">cubic meters</option>
              <option value="square meters" className="text-gray-900">square meters</option>
            </select>
            {formik.touched.quantityUnit && formik.errors.quantityUnit && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.quantityUnit}</p>
            )}
          </div>

          <div>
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
              className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isSubmitting}
            />
            {formik.touched.price && formik.errors.price && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.price}</p>
            )}
          </div>
        </div>

        {/* Location Section with Detect Button */}
        <div className="space-y-4">
          {/* Detect Location Button */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">📍 Location Details</h3>
            <motion.button
              type="button"
              onClick={handleDetectLocation}
              disabled={isDetectingLocation || isSubmitting}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors disabled:bg-green-400 disabled:cursor-not-allowed text-sm font-medium"
            >
              {isDetectingLocation ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Detecting...
                </>
              ) : (
                <>
                  <FiMapPin className="text-lg" />
                  Detect My Location
                </>
              )}
            </motion.button>
          </div>

          {isDetectingLocation && (
            <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg text-sm">
              Please allow location permission in browser popup...
            </div>
          )}

          {/* City, Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                City *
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
                    formik.setFieldValue("latitude", cityData.lat.toString());
                    formik.setFieldValue("longitude", cityData.lng.toString());
                  }
                }}
                onBlur={formik.handleBlur}
                placeholder="City"
                className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
              {formik.touched.city && formik.errors.city && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.city}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Address *
              </label>
              <input
                name="address"
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Full Address"
                className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
              {formik.touched.address && formik.errors.address && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.address}</p>
              )}
            </div>
          </div>

          {/* Latitude & Longitude */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Latitude
              </label>
              <input
                name="latitude"
                type="number"
                step="any"
                value={formik.values.latitude}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Auto-filled from city or location detection"
                className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
              {formik.touched.latitude && formik.errors.latitude && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.latitude}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Longitude
              </label>
              <input
                name="longitude"
                type="number"
                step="any"
                value={formik.values.longitude}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Auto-filled from city or location detection"
                className="w-full border border-blue-400 p-2 rounded-lg text-gray-900 placeholder-gray-500 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
              {formik.touched.longitude && formik.errors.longitude && (
                <p className="text-red-500 text-sm mt-1">{formik.errors.longitude}</p>
              )}
            </div>
          </div>
        </div>

        {/* Image Upload - Improved Section */}
        <div className="w-full">
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Upload Product Image *
          </label>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* File Input Section */}
            <div className="flex-1">
              <div className="flex items-center gap-3 p-4 border-2 border-dashed border-blue-300 rounded-lg hover:border-blue-500 transition-colors">
                <FiImage className="text-2xl text-blue-500 flex-shrink-0" />
                <div className="flex-1">
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                    disabled={isSubmitting}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Supports: JPEG, PNG, JPG, WEBP (Max 10MB)
                  </p>
                </div>
              </div>
              {formik.touched.image && formik.errors.image && (
                <p className="text-red-500 text-sm mt-2">{formik.errors.image}</p>
              )}
            </div>

            {/* Image Preview - Full Size */}
            {preview && (
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 mb-2">Image Preview:</p>
                <div className="relative w-full h-64 md:h-80 border-2 border-blue-200 rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={preview}
                    alt="Product preview"
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  This is how your product image will appear
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          {/* Submit Button */}
          <motion.button
            whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
            type="submit"
            disabled={isSubmitting}
            className={`flex-1 py-3 font-semibold rounded-lg shadow-md transition-colors ${
              isSubmitting 
                ? 'bg-gray-400 cursor-not-allowed text-gray-700' 
                : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Adding Product...
              </div>
            ) : (
              'Add Product'
            )}
          </motion.button>
        </div>

        {/* Status Message */}
        {message && (
          <div className={`p-3 rounded-lg text-center ${
            message.includes("success") 
              ? "bg-green-100 text-green-700 border border-green-300" 
              : "bg-red-100 text-red-700 border border-red-300"
          }`}>
            {message}
          </div>
        )}
      </motion.form>
    </div>
    </>
  );
};

export default ProductForm;