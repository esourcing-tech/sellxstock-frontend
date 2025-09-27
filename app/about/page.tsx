import React from "react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Excess Materials</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Excess Materials is a secure platform where buyers can browse and purchase mechanical, electrical, and plumbing products efficiently. 
          All seller and company names are hidden to maintain privacy.
        </p>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold mb-4">How It Works</h2>
          <p className="text-gray-700 max-w-3xl mx-auto">
            The seller/admin team uploads images and details of excess materials via a secure dashboard. 
            Buyers can browse through the listed products, filter by category, and make informed purchases—all while the sellers remain anonymous.
          </p>
        </div>

        {/* Buyer Benefits */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold mb-8">Benefits for Buyers</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white shadow-md p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-2">Anonymous Sellers</h3>
              <p className="text-gray-600">All seller and company details are hidden for privacy and security.</p>
            </div>
            <div className="bg-white shadow-md p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-2">Wide Product Range</h3>
              <p className="text-gray-600">Browse mechanical, electrical, and plumbing products in one place.</p>
            </div>
            <div className="bg-white shadow-md p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-2">Easy & Secure</h3>
              <p className="text-gray-600">Products are uploaded through a secure dashboard and can be purchased safely by buyers.</p>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700 max-w-3xl mx-auto">
            Our mission is to create a safe, anonymous, and efficient marketplace for buyers to access quality excess materials without compromising privacy.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
