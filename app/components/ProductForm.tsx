"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiPackage, FiImage } from "react-icons/fi";
import Image from "next/image";
import { useFormik } from "formik";
import * as Yup from "yup";
import { categoryMap } from "../utils/categoryMap";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  companyName: Yup.string().required("Company name is required"),
  name: Yup.string().required("Product name is required"),
  category: Yup.string().required("Category is required"),
  subCategory: Yup.string().required("Sub-category is required"),
  specification: Yup.string().notRequired(),
  description: Yup.string().notRequired(),
  quantity: Yup.number().typeError("Quantity must be a number").required("Quantity is required"),
  quantityUnit: Yup.string().required("Quantity unit is required"),
  price: Yup.number().typeError("Price must be a number").required("Price is required"),
  city: Yup.string().required("City is required"),
  address: Yup.string().required("Address is required"),
  latitude: Yup.number().notRequired(),
  longitude: Yup.number().notRequired(),
});

const ProductForm = ({
  productId,
  onSuccess,
}: {
  productId?: string;
  onSuccess: () => void;
}) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  //  Edit mode: Load product data by id
  useEffect(() => {
    if (productId) {
      axios
        .get(`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`)
        .then((res) => {
          formik.setValues({
            ...formik.values,
            ...res.data,
            quantity: res.data.quantity || "",
            price: res.data.price || "",
            latitude: res.data.latitude || "",
            longitude: res.data.longitude || "",
            image: null,
          });
          if (res.data.imageUrl) setPreview(res.data.imageUrl);
        })
        .catch((err) => console.error("Error loading product:", err));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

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
          // Step 1: Get presigned URL
          const presignedRes = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/products/upload-url`,
            {
              filename: values.image.name,
              contentType: values.image.type,
            }
          );

          const { uploadUrl, key, publicUrl } = presignedRes.data;

          // Step 2: Upload to S3
          await axios.put(uploadUrl, values.image, {
            headers: { "Content-Type": values.image.type },
          });

          imageUrl = publicUrl;
          imageKey = key;
        }

        if (productId) {
          // ✅ Edit product
          const res = await axios.put(
            `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`,
            {
              ...values,
              quantity: Number(values.quantity),
              price: Number(values.price),
              latitude: Number(values.latitude),
              longitude: Number(values.longitude),
              ...(imageUrl && { imageUrl, imageKey }),
            }
          );
          toast.success("✏️ Product updated successfully!");
          console.log("Updated Product:", res.data);
        } else {
          // ✅ Create product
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
          toast.success("😊 Product added successfully!");
          console.log("New Product:", res.data);
        }

        onSuccess(); // refresh list
        resetForm();
        setPreview(null);
      } catch (err) {
        console.error("Error:", err);
        setMessage("Failed to save product. Check server logs.");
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
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6 tracking-wide">
          {productId ? "✏️ Edit Product" : "🛒 Add New Product"}
        </h2>

        {/* --- form fields (same as tere code me hai) --- */}

        {/* Submit Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md cursor-pointer"
        >
          {productId ? "Update" : "Submit"}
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
