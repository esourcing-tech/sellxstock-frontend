"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";

const enquirySchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number")
    .required("Phone number is required"),
  message: Yup.string().optional(),
});

interface EnquireFormProps {
  productId: string;
}

export default function EnquireForm({ productId }: EnquireFormProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {/* WhatsApp button */}
        <a
          href="https://wa.me/+917021980864"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:bg-green-600 transition duration-300"
        >
          <FaWhatsapp size={28} className="text-white" />
        </a>

        {/* Enquiry button */}
        <button
          onClick={() => setIsOpen(true)}
          className="px-5 py-3 rounded-full bg-green-600 text-white font-semibold shadow-lg hover:bg-green-700 transition duration-300 cursor-pointer"
        >
          Enquire Now
        </button>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50 z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[90%] max-w-md p-6 relative">
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl cursor-pointer"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
              Enquire Now
            </h2>

            {/* Formik Form */}
            <Formik
              initialValues={{
                name: "",
                email: "",
                phone: "",
                message: "",
                productId, // hidden field
              }}
              validationSchema={enquirySchema}
              onSubmit={async (values, { resetForm }) => {
                try {
                  const res = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/enquiries`,
                    values
                  );
                  toast.success(
                    res.data.message || "Enquiry submitted successfully!"
                  );
                  resetForm();
                  setIsOpen(false);
                } catch (err) {
                  console.error("Submit Error:", err);
                  const error = err as AxiosError<{ message: string }>;
                  const msg =
                    error?.response?.data?.message ||
                    "Failed to submit enquiry. Please try again.";
                  toast.error(msg);
                }
              }}
            >
              {({ errors, touched }) => (
                <Form className="flex flex-col gap-4 text-gray-800">
                  {/* Hidden productId */}
                  <Field type="hidden" name="productId" />

                  {/* Name */}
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

                  {/* Email */}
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

                  {/* Phone */}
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

                  {/* Message */}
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

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-300 cursor-pointer"
                  >
                    Submit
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
