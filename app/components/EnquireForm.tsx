"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import SEO from "./SEO";

const enquirySchema = Yup.object().shape({
  enquiryType: Yup.string()
    .oneOf(["buyer", "seller"], "Please select enquiry type")
    .required("Enquiry type is required"),
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number")
    .required("Phone number is required"),
  message: Yup.string().optional(),
  scrapCategory: Yup.string().optional(),
});

interface EnquireFormProps {
  productId: string;
  slug: string;
  showWhatsapp?: boolean;
  variant?: "floating" | "inline" | "cta";  // <-- Add CTA here
   submitButtonText?: string;
}

export default function EnquireForm({
  productId,
  slug,
  showWhatsapp = true,
  variant = "floating",
}: EnquireFormProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <SEO page="enquire" />

      {/* Buttons Section */}
      {variant === "floating" ? (
        <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
          {showWhatsapp && (
            <a
              href="https://wa.me/+917021980864"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:bg-green-600 transition duration-300"
            >
              <FaWhatsapp size={28} className="text-white" />
            </a>
          )}

          <button
            onClick={() => setIsOpen(true)}
            className="px-5 py-3 rounded-full bg-green-600 text-white font-semibold shadow-lg hover:bg-green-700 transition duration-300 cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      ) : (
        <div className="flex justify-start mt-4">
          <button
            onClick={() => setIsOpen(true)}
            className="px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition duration-300 cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      )}

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl cursor-pointer"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
              Enquire Now
            </h2>

            <Formik
              initialValues={{
                enquiryType: "buyer",
                name: "",
                email: "",
                phone: "",
                message: "",
                productId,
                slug,
                scrapCategory: "",
              }}
              validationSchema={enquirySchema}
              onSubmit={async (values, { resetForm }) => {
                try {
                  const res = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/enquiries`,
                    values
                  );
                  toast.success(
                    res.data.message || "🎉 Enquiry submitted successfully!"
                  );
                  resetForm();
                  setIsOpen(false);
                } catch (err) {
                  console.error("Submit Error:", err);
                  const error = err as AxiosError<{ message: string }>;
                  const msg =
                    error?.response?.data?.message ||
                    "❌ Failed to submit enquiry. Please try again.";
                  toast.error(msg);
                }
              }}
            >
              {({ errors, touched, values, setFieldValue }) => (
                <Form className="flex flex-col gap-4 text-gray-800">
                  <Field type="hidden" name="productId" />
                  <Field type="hidden" name="slug" />

                  {/* Buyer/Seller Ratio Buttons */}
                  <div className="mb-2">
                    <p className="font-medium text-gray-700 mb-2">
                      Select Enquiry Type:
                    </p>
                    <div className="flex gap-3">
                      <label className="flex-1">
                        <input
                          type="radio"
                          name="enquiryType"
                          value="buyer"
                          checked={values.enquiryType === "buyer"}
                          onChange={() => setFieldValue("enquiryType", "buyer")}
                          className="hidden"
                        />
                        <div
                          className={`w-full py-3 text-center border rounded-lg cursor-pointer transition-all ${
                            values.enquiryType === "buyer"
                              ? "bg-green-50 border-green-500 text-green-700 font-medium"
                              : "border-gray-300 text-gray-600 hover:border-gray-400"
                          }`}
                        >
                          Buyer
                        </div>
                      </label>

                      <label className="flex-1">
                        <input
                          type="radio"
                          name="enquiryType"
                          value="seller"
                          checked={values.enquiryType === "seller"}
                          onChange={() =>
                            setFieldValue("enquiryType", "seller")
                          }
                          className="hidden"
                        />
                        <div
                          className={`w-full py-3 text-center border rounded-lg cursor-pointer transition-all ${
                            values.enquiryType === "seller"
                              ? "bg-green-50 border-green-500 text-green-700 font-medium"
                              : "border-gray-300 text-gray-600 hover:border-gray-400"
                          }`}
                        >
                          Seller
                        </div>
                      </label>
                    </div>
                    <ErrorMessage
                      name="enquiryType"
                      component="p"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Common Fields - ALL SAME AS BEFORE */}
                  <Field
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                      errors.name && touched.name
                        ? "border-red-500"
                        : "border-gray-500"
                    }`}
                  />
                  <ErrorMessage
                    name="name"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />

                  <Field
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                      errors.email && touched.email
                        ? "border-red-500"
                        : "border-gray-500"
                    }`}
                  />
                  <ErrorMessage
                    name="email"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />

                  <Field
                    name="phone"
                    type="text"
                    placeholder="Your Phone Number"
                    maxLength={10}
                    onInput={(e: React.FormEvent<HTMLInputElement>) =>
                      (e.currentTarget.value = e.currentTarget.value.replace(
                        /[^0-9]/g,
                        ""
                      ))
                    }
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                      errors.phone && touched.phone
                        ? "border-red-500"
                        : "border-gray-500"
                    }`}
                  />
                  <ErrorMessage
                    name="phone"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />

                  {values.enquiryType === "seller" && (
                    <>
                      <Field
                        name="scrapCategory"
                        type="text"
                        placeholder="Scrap Category"
                        className="w-full px-4 py-2 border rounded-lg border-gray-500 focus:outline-none"
                      />
                      <ErrorMessage
                        name="scrapCategory"
                        component="p"
                        className="text-red-500 text-sm"
                      />
                    </>
                  )}

                  <Field
                    as="textarea"
                    name="message"
                    rows={4}
                    placeholder="Your Message"
                    className="w-full px-4 py-2 border rounded-lg border-gray-500 focus:outline-none"
                  />
                  <ErrorMessage
                    name="message"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />

                  <button
                    type="submit"
                    className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-300 cursor-pointer"
                  >
                    Submit {values.enquiryType === "buyer" ? "Buyer" : "Seller"}{" "}
                    Enquiry
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </>
  );
}
