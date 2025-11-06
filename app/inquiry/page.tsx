"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import EnquireForm from "../components/EnquireForm";
import { FaShieldAlt, FaClock, FaUsers, FaStar } from "react-icons/fa";

export default function EnquirePage() {
  const params = useSearchParams();
  const productId = params.get("productId") || "";
  const slug = params.get("slug") || "";

  const features = [
    {
      icon: <FaShieldAlt className="text-green-500" />,
      title: "Verified Sellers",
      description: "All our sellers are verified for authenticity",
    },
    {
      icon: <FaClock className="text-blue-500" />,
      title: "24h Response",
      description: "Get quotes within 24 hours",
    },
    {
      icon: <FaUsers className="text-purple-500" />,
      title: "Multiple Quotes",
      description: "Receive competitive offers",
    },
    {
      icon: <FaStar className="text-yellow-500" />,
      title: "Best Prices",
      description: "Guaranteed competitive pricing",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Get Competitive <span className="text-green-600">Quotes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
          >
            Connect with verified buyers and get the best prices for your
            industrial scrap materials. Multiple quotes delivered within 24
            hours.
          </motion.p>

          {/* Enquire Form Component */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-md mx-auto"
          >
            <EnquireForm productId={productId} slug={slug} variant="inline" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center space-x-4">
                <div className="text-2xl">{feature.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16"
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get the Best Price for Your Scrap?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied sellers who trust SellXStock
          </p>
          <div className="flex items-center justify-center">
            <EnquireForm productId={productId} slug={slug} variant="inline" />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
