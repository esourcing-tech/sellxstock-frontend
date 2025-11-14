"use client";
import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaComment,
  FaMapMarkerAlt,
  FaIndustry,
  FaShieldAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaClock,
  FaHeadset,
} from "react-icons/fa";
import { Toaster, toast } from "react-hot-toast";
import SeoHead from "../(seo)/SeoHead";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("🎉Your enquiry has been submitted successfully!", {
          duration: 5000,
          style: {
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
            color: "#166534",
            padding: "16px",
            borderRadius: "8px",
            fontSize: "14px",
          },
        });
        setFormData({ name: "", email: "", number: "", message: "" });
      } else {
        toast.error(
          `Submission failed: ${data.message || "Please try again"}`,
          {
            duration: 5000,
            style: {
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#dc2626",
              padding: "16px",
              borderRadius: "8px",
              fontSize: "14px",
            },
          }
        );
      }
    } catch (error) {
      console.error(error);
      toast.error(
        "Network error. Please check your connection and try again.",
        {
          duration: 9000,
          style: {
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#dc2626",
          },
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
  title="Contact SellXStock | Scrap Marketplace Support & Enquiries"
  description="Contact SellXStock for industrial scrap material enquiries, support and business partnerships. Available 24/7 for quotes and assistance."
  canonical="https://sellxstock.com/contact"
/>


      {/* Toast Container - Single toast at a time */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 9000,
          style: {
            background: "#fff",
            color: "#333",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
            borderRadius: "12px",
            border: "1px solid #e5e7eb",
            padding: "16px",
            fontSize: "14px",
            maxWidth: "400px",
          },
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Header Section */}
        <div className="relative bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
                <FaHeadset className="text-blue-300" />
                <span className="text-sm font-medium text-blue-100">24/7 Customer Support</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Connect With <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Industry Leaders</span>
              </h1>
              
              <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Partner with India&apos;s premier scrap metal experts. Get competitive pricing, 
                professional recycling solutions, and exceptional service.
              </p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500"></div>
        </div>

        {/* Stats Bar */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Satisfied Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Quick Response</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Transparent Pricing</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">15+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              {/* Company Info Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="w-2 h-8 bg-blue-600 rounded-full mr-3"></div>
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300">
                      <FaPhone className="text-blue-600 group-hover:text-white text-lg transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Sales & Support
                      </h3>
                      <a
                        href="tel:+917021980864"
                        className="text-gray-600 hover:text-blue-600 transition-colors duration-300 block text-lg"
                      >
                        +91 70219 80864
                      </a>
                      <p className="text-sm text-gray-500 mt-1">
                        Mon-Sun: 7:00 AM - 10:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-600 transition-all duration-300">
                      <FaEnvelope className="text-green-600 group-hover:text-white text-lg transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Email Address
                      </h3>
                      <a
                        href="mailto:stocksell2025@gmail.com"
                        className="text-gray-600 hover:text-blue-600 transition-colors duration-300 block"
                      >
                        stocksell2025@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-600 transition-all duration-300">
                      <FaMapMarkerAlt className="text-purple-600 group-hover:text-white text-lg transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Head Office
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        S-33/S-46, 2nd Floor, Fantasia Business Park, Plot no.
                        47, Sector 30A, Vashi, Navi Mumbai – 400 703,
                        Maharashtra
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Quick Action Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-200">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                  <FaWhatsapp className="text-green-500 mr-2" />
                  Quick WhatsApp Inquiry
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Send us photos of your scrap material for instant quote
                </p>
                <a
                  href="https://wa.me/+917021980864"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <FaWhatsapp className="text-xl" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Get Scrap Quote
                  </h2>
                  <p className="text-gray-600">
                    Fill out the form below and our scrap experts will contact
                    you within 30 minutes with competitive pricing.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name Field */}
                    <div className="relative">
                      <label className="block text-gray-700 font-semibold mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 rounded-xl px-12 py-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-400"
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div className="relative">
                      <label className="block text-gray-700 font-semibold mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          placeholder="Enter your email address"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 rounded-xl px-12 py-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone Field */}
                    <div className="relative">
                      <label className="block text-gray-700 font-semibold mb-2">
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="tel"
                          name="number"
                          placeholder="Enter your mobile number"
                          value={formData.number}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 rounded-xl px-12 py-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-400"
                        />
                      </div>
                    </div>

                    {/* Quick Info */}
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-center space-x-2 text-blue-700">
                        <FaIndustry className="text-blue-600" />
                        <span className="font-semibold text-sm">
                          Scrap Materials We Buy:
                        </span>
                      </div>
                      <p className="text-blue-600 text-xs mt-2">
                        Steel • Aluminum • Copper • Brass • Stainless Steel •
                        Iron • Electronics • Automotive
                      </p>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="relative">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Your Scrap Details *
                    </label>
                    <div className="relative">
                      <FaComment className="absolute left-4 top-4 text-gray-400" />
                      <textarea
                        name="message"
                        placeholder="Tell us about your scrap material, quantity, location, and any specific requirements..."
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-xl px-12 py-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-400 resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center space-x-2 ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 transform hover:-translate-y-1 hover:shadow-2xl"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        <span>Get Instant Quote</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-gray-500 text-sm">
                    By submitting, you agree to our terms and privacy policy. We
                    promise not to spam you.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
