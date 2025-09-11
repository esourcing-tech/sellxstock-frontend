"use client";

import { exportPages } from "next/dist/export/worker";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          About Scrap Access Material
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Scrap Access Material is a platform designed to connect suppliers with
          buyers who are looking for affordable scrap materials. Our goal is to
          promote sustainability and make recycling more accessible by providing
          an easy-to-use marketplace.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Here, <span className="font-semibold">suppliers</span> can upload
          their unused, extra, or waste materials, while{" "}
          <span className="font-semibold">buyers</span> can browse and purchase
          those materials at affordable prices. Buyers can{" "}
          <span className="underline">only purchase</span> scrap materials and
          cannot upload products.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          By connecting manufacturers, suppliers, and buyers in one place, we
          aim to support the circular economy and encourage an
          environment-friendly approach to resource utilization.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Our Mission
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          ✅ Promote efficient use of scrap materials <br />
          ✅ Connect local suppliers with genuine buyers <br />
          ✅ Encourage sustainable and eco-friendly recycling practices
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Why Choose Us?
        </h2>
        <ul className="list-disc list-inside text-gray-700 text-lg leading-relaxed">
          <li>Simple and transparent platform for scrap material trade</li>
          <li>Affordable access to quality scrap materials for buyers</li>
          <li>Supports green and sustainable practices</li>
          <li>Strong network of trusted suppliers</li>
        </ul>
      </div>
    </div>
  );
}

export default AboutPage    
