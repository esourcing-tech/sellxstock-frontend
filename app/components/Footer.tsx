import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaShieldAlt,
  FaFileContract,
  FaHome,
  FaInfoCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaIndustry,
  FaRecycle,
  FaTruck,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-200 py-10 md:py-12 relative overflow-hidden border-t border-gray-700">

      {/* ✅ Enhanced LocalBusiness Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "IndustrialBusiness",
            name: "SellXStock",
            url: "https://www.sellxstock.com",
            description:
              "India's leading industrial scrap marketplace. Buy & sell metal scrap, plastic scrap, electronic waste with verified sellers and best prices.",
            telephone: "+917021980864",
            email: "stocksell2025@gmail.com",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "S-33/S-46, 2nd Floor, Fantasia Business Park Premises, Plot no. 47, Sec-30A",
              addressLocality: "Vashi, Navi Mumbai",
              postalCode: "400703",
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
            areaServed: "India",
            industry: "Recycling & Waste Management",
            knowsAbout: [
              "Industrial Scrap",
              "Metal Recycling",
              "Plastic Scrap",
              "E-Waste Management",
            ],
            sameAs: [
              "https://facebook.com/sellxstock",
              "https://instagram.com/sellxstock",
              "https://linkedin.com/company/sellxstock",
              "https://twitter.com/sellxstock",
            ],
          }),
        }}
      />

      {/* Background Industrial Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-24 h-24 bg-blue-600 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-green-600 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-yellow-500 rounded-full blur-2xl"></div>

        {/* Industrial Pattern Overlay */}
        <div
          className="absolute inset-0 bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Grid - Fixed for Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info - SEO Optimized */}
          <div
            className="space-y-6"
            itemScope
            itemType="https://schema.org/Organization"
          >
            <div className="flex items-center space-x-3">
              <div
                className="w-12 h-12 rounded-full 
                                  bg-gradient-to-br from-blue-600 via-cyan-500 to-green-500
                                  flex items-center justify-center 
                                  shadow-lg transition-all duration-700 
                                  group-hover:scale-110 group-hover:rotate-3
                                  group-hover:shadow-2xl group-hover:shadow-cyan-500/40
                                  hover:animate-spin-slow"
              >
                <FaRecycle
                  className="text-white text-2xl drop-shadow-lg 
                                         transition-transform duration-1000 
                                         group-hover:rotate-180"
                />
              </div>
              <div>
                <h2
                  className="font-bold text-2xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
                  itemProp="name"
                >
                  SellXStock
                </h2>
                <p className="text-sm text-gray-400" itemProp="description">
                  Industrial Scrap Marketplace
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Indias most trusted platform for industrial scrap trading.
              Connecting verified buyers and sellers for metal, plastic, and
              electronic waste recycling.
            </p>
            {/* Social Media - Enhanced for Business */}
            <div className="pt-4">
              <h4 className="font-semibold text-gray-300 mb-4 text-sm">
                Follow Our Business
              </h4>
              <div
                className="flex space-x-3"
                itemScope
                itemType="https://schema.org/Organization"
              >
                <a
                  href="https://facebook.com/sellxstock"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-blue-600 transition-all transform hover:-translate-y-1 hover:shadow-lg"
                  aria-label="Follow us on Facebook"
                  itemProp="sameAs"
                >
                  <FaFacebookF className="text-sm" />
                </a>
                <a
                  href="https://instagram.com/sellxstock"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 transition-all transform hover:-translate-y-1 hover:shadow-lg"
                  aria-label="Follow us on Instagram"
                  itemProp="sameAs"
                >
                  <FaInstagram className="text-sm" />
                </a>
                <a
                  href="https://linkedin.com/company/sellxstock"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-blue-700 transition-all transform hover:-translate-y-1 hover:shadow-lg"
                  aria-label="Follow us on LinkedIn"
                  itemProp="sameAs"
                >
                  <FaLinkedinIn className="text-sm" />
                </a>
                <a
                  href="https://twitter.com/sellxstock"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-700 hover:bg-blue-400 transition-all transform hover:-translate-y-1 hover:shadow-lg"
                  aria-label="Follow us on Twitter"
                  itemProp="sameAs"
                >
                  <FaTwitter className="text-sm" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links & Legal Combined - Fixed for Mobile */}
          <div className="grid grid-cols-2 gap-6 md:gap-8 lg:col-span-2 md:col-span-1">
            {/* Quick Links - SEO Optimized Internal Linking */}
            <div
              className="space-y-6"
              itemScope
              itemType="https://schema.org/SiteNavigationElement"
            >
              <h3 className="font-bold text-xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Quick Links
              </h3>
              <ul className="text-gray-400 space-y-3">
                <li>
                  <Link
                    href="/"
                    className="hover:text-white flex items-center group transition-all duration-300 hover:translate-x-2 p-2 rounded-lg hover:bg-white/5"
                    itemProp="url"
                  >
                    <FaHome className="mr-3 text-blue-400 group-hover:text-blue-300 flex-shrink-0" />
                    <span itemProp="name" className="text-sm">
                      Home
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white flex items-center group transition-all duration-300 hover:translate-x-2 p-2 rounded-lg hover:bg-white/5"
                    itemProp="url"
                  >
                    <FaInfoCircle className="mr-3 text-green-400 group-hover:text-green-300 flex-shrink-0" />
                    <span itemProp="name" className="text-sm">
                      About Us
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white flex items-center group transition-all duration-300 hover:translate-x-2 p-2 rounded-lg hover:bg-white/5"
                    itemProp="url"
                  >
                    <FaEnvelope className="mr-3 text-red-400 group-hover:text-red-300 flex-shrink-0" />
                    <span itemProp="name" className="text-sm">
                      Contact
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal & Business */}
            <div className="space-y-6">
              <h3 className="font-bold text-xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Legal & Business
              </h3>
              <ul className="text-gray-400 space-y-3">
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-white flex items-center group transition-all duration-300 hover:translate-x-2 p-2 rounded-lg hover:bg-white/5"
                  >
                    <FaFileContract className="mr-3 text-purple-400 group-hover:text-purple-300 flex-shrink-0" />
                    <span className="text-sm">Terms & Conditions</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white flex items-center group transition-all duration-300 hover:translate-x-2 p-2 rounded-lg hover:bg-white/5"
                  >
                    <FaShieldAlt className="mr-3 text-indigo-400 group-hover:text-indigo-300 flex-shrink-0" />
                    <span className="text-sm">Privacy Policy</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info - Rich Snippet Ready */}
          <div className="space-y-6 md:col-span-2 lg:col-span-1">
            <h3 className="font-bold text-xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Contact Info
            </h3>
            <div className="text-gray-400 space-y-4 text-sm">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-red-400 mt-1 flex-shrink-0" />
                <div
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <p className="font-semibold text-gray-300">Head Office:</p>
                  <p className="leading-relaxed">
                    <span itemProp="streetAddress">
                      S-33/S-46, 2nd Floor, Fantasia Business Park Premises,
                      Plot no. 47, Sec-30A
                    </span>
                    ,<br />
                    <span itemProp="addressLocality">Vashi, Navi Mumbai</span> -
                    <span itemProp="postalCode"> 400703</span>,<br />
                    <span itemProp="addressRegion">Maharashtra</span>,
                    <span itemProp="addressCountry">India</span>
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FaPhone className="text-green-400 transform rotate-90" />
                  <div>
                    <span className="font-semibold text-gray-300">Phone:</span>
                    <a
                      href="tel:+917021980864"
                      itemProp="telephone"
                      className="hover:text-white block transition-colors"
                    >
                      +91 70219 80864
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <FaEnvelope className="text-blue-400" />
                  <div>
                    <span className="font-semibold text-gray-300">Email:</span>
                    <a
                      href="mailto:stocksell2025@gmail.com"
                      itemProp="email"
                      className="hover:text-white block transition-colors"
                    >
                      stocksell2025@gmail.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp Business */}
                <div className="flex items-center space-x-3">
                  <FaWhatsapp className="text-green-400" />
                  <div>
                    <span className="font-semibold text-gray-300">
                      WhatsApp:
                    </span>
                    <a
                      href="https://wa.me/917021980864"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white block transition-colors"
                    >
                      +91 70219 80864
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
