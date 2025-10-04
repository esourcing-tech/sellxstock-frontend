import React from "react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            A secure and innovative platform that streamlines the buying and selling of scrap materials 
            through seamless auctions, advanced tools and real-time updates.
          </p>
          <div className="bg-blue-500 bg-opacity-20 p-6 rounded-lg border border-blue-400">
            <p className="text-lg">
              Transforming the scrap materials industry with cutting-edge technology and unparalleled security.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Platform Features</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Discover the comprehensive features designed to make scrap trading efficient, secure, and profitable for everyone.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Security Features */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">🔒 Secure Registration & Verification</h3>
              <p className="text-gray-600">
                We prioritize trust and security by implementing a comprehensive registration and 
                verification system for both buyers and sellers.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">💳 Secure Payment Gateway</h3>
              <p className="text-gray-600">
                Our reliable payment gateway ensures secure and hassle-free transactions, 
                providing peace of mind for every user.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">🏪 Organized Marketplace</h3>
              <p className="text-gray-600">
                Explore a well-structured platform with categories and subcategories for easy navigation, 
                catering to all types of scrap materials.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">📊 Extensive Auction Catalogue</h3>
              <p className="text-gray-600">
                Explore a diverse auction catalogue of scrap materials with detailed descriptions and images. 
                Place bids seamlessly using our intuitive system.
              </p>
            </div>
          </div>

          {/* Advanced Features */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">🛠️ Smart Tools for Sellers</h3>
              <p className="text-gray-600">
                Showcase scrap materials with detailed descriptions, pricing, and images, while managing 
                auctions with tools for reserve prices, bid increments, and durations.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-indigo-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">⚡ Real-Time Bidding System</h3>
              <p className="text-gray-600">
                Buyers can place bids effortlessly and stay informed with real-time updates on auction 
                statuses, bids, and winners, ensuring a transparent process.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-teal-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">📈 Efficient Bid Monitoring</h3>
              <p className="text-gray-600">
                Stay informed with our bid monitoring feature, tracking your auctions in real time. 
                Utilize advanced search and filter options to find materials by location, price, category, and more.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-3">👥 Dedicated Customer Support</h3>
              <p className="text-gray-600">
                Were here to assist you with any questions or concerns through email, phone, or live chat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Simple, transparent, and efficient process for both buyers and sellers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Register & Verify</h3>
              <p className="text-gray-600">
                Complete our secure registration and verification process to join our trusted community.
              </p>
            </div>

            <div className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">List or Bid</h3>
              <p className="text-gray-600">
                Sellers list materials with detailed info, buyers browse and place real-time bids.
              </p>
            </div>

            <div className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Transaction</h3>
              <p className="text-gray-600">
                Complete transactions through our secure payment gateway with full support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          To revolutionize the scrap materials industry by providing a secure, transparent, and efficient 
          platform that connects buyers and sellers worldwide, while ensuring the highest standards of 
          security and customer satisfaction.
        </p>
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <p className="text-blue-800 font-medium">
            Empowering businesses through innovative scrap trading solutions
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;