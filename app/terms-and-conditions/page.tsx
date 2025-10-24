import Link from "next/link";
import {
  FaFileContract,
  FaShieldAlt,
  FaExclamationTriangle,
  FaUserLock,
  FaInfoCircle,
  FaIndustry,
  FaBuilding,
  FaWarehouse,
  FaHandshake,
  FaBalanceScale,
  FaSync,
  FaEnvelope,
  FaGlobe,
  FaCog,
  FaHardHat,
  FaCertificate,
  FaTools,
  FaClipboardCheck,
} from "react-icons/fa";
import TermsSidebar from "../components/TermsSidebar";
import SEO from "../components/SEO";

export const metadata = {
  title: "Terms & Conditions | SellxStock - Industrial Materials Platform",
  description:
    "Professional terms and conditions for SellxStock - Your trusted platform for industrial MEP materials and equipment trading.",
};

export default function TermsPage() {
  return (
    <>
    <SEO  page='terms'/>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-gray-50/30">
        {/* Premium Industrial Header */}
        <div className="relative bg-gradient-to-r from-gray-900 via-blue-900 to-slate-900 text-white overflow-hidden">
          {/* Industrial Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                 linear-gradient(30deg, transparent 49%, currentColor 50%, transparent 51%),
                 linear-gradient(-30deg, transparent 49%, currentColor 50%, transparent 51%)
               `,
              backgroundSize: "60px 60px",
            }}
          ></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              {/* Premium Icon Container */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-3xl blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl">
                    <FaFileContract className="text-6xl text-white" />
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full animate-bounce"></div>
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Terms & Conditions
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Industrial-Grade Protocols for MEP Material Trading on
                SellxStock Platform
              </p>

              {/* Premium Badges */}
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <FaHardHat className="text-amber-400" />
                    Industrial Grade
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <FaShieldAlt className="text-green-400" />
                    Secure Platform
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <FaTools className="text-cyan-400" />
                    MEP Materials
                  </span>
                </div>
              </div>

              {/* Industrial Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-2xl mx-auto">
                {[
                  {
                    label: "MEP Categories",
                    value: "12+",
                    color: "border-blue-400",
                  },
                  {
                    label: "Secure Process",
                    value: "100%",
                    color: "border-green-400",
                  },
                  { label: "Verified", value: "✓", color: "border-purple-400" },
                  {
                    label: "Support",
                    value: "24/7",
                    color: "border-amber-400",
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="text-2xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-blue-200 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <TermsSidebar />

            {/* Premium Main Content */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl shadow-2xl border border-gray-200/60 overflow-hidden backdrop-blur-sm">
                <div className="p-8">
                  {/* Premium Introduction */}
                  <section className="mb-16">
                    <div className="relative bg-gradient-to-r from-blue-50/80 to-indigo-50/80 border-l-4 border-blue-500 p-8 rounded-2xl shadow-lg overflow-hidden">
                      {/* Background Pattern */}
                      <div
                        className="absolute inset-0 opacity-5"
                        style={{
                          backgroundImage: `radial-gradient(circle at 25px 25px, #3b82f6 2px, transparent 0)`,
                          backgroundSize: "50px 50px",
                        }}
                      ></div>
                      <div className="relative">
                        <p className="text-gray-800 text-lg leading-relaxed font-medium">
                          Welcome to{" "}
                          <strong className="text-blue-700 bg-blue-100 px-2 py-1 rounded">
                            SellxStock
                          </strong>{" "}
                          — the premier industrial platform connecting
                          businesses with quality excess, scrap, and surplus
                          materials in the mechanical, electrical, and plumbing
                          (MEP) sectors.
                        </p>
                        <p className="text-gray-700 mt-4 flex items-center gap-2">
                          <FaGlobe className="text-blue-500" />
                          By accessing our platform at{" "}
                          <a
                            href="https://www.sellxstock.com"
                            className="text-blue-600 underline font-semibold hover:text-blue-700 transition-colors"
                            target="_blank"
                          >
                            www.sellxstock.com
                          </a>
                          , you acknowledge and agree to these professional
                          terms governing industrial material trading.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Platform Purpose - Premium */}
                  <section id="purpose" className="mb-16 scroll-mt-32">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="relative">
                        <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-md opacity-20 animate-pulse"></div>
                        <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-2xl shadow-lg">
                          <FaIndustry className="text-2xl text-white" />
                        </div>
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">
                          1. Platform Purpose & Scope
                        </h2>
                        <p className="text-gray-600 mt-1">
                          Industrial Material Trading Framework
                        </p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div className="relative bg-gradient-to-br from-blue-50 to-blue-100/50 p-6 rounded-2xl border border-blue-200/60 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="bg-white p-3 rounded-xl border border-blue-200 shadow-sm">
                            <FaWarehouse className="text-blue-600 text-xl" />
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg">
                            Industrial Catalogue
                          </h3>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          Comprehensive digital catalogue showcasing MEP
                          materials, equipment, and industrial components for
                          business procurement with detailed technical
                          specifications.
                        </p>
                      </div>

                      <div className="relative bg-gradient-to-br from-green-50 to-green-100/50 p-6 rounded-2xl border border-green-200/60 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="absolute top-4 right-4 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="bg-white p-3 rounded-xl border border-green-200 shadow-sm">
                            <FaHandshake className="text-green-600 text-xl" />
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg">
                            Business Enquiries
                          </h3>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          Professional enquiry system for businesses to request
                          quotations and technical specifications for industrial
                          materials with secure communication channels.
                        </p>
                      </div>
                    </div>

                    {/* Premium Note Box */}
                    <div className="bg-gradient-to-r from-amber-50 to-yellow-50/50 border-l-4 border-amber-400 p-6 rounded-2xl shadow-lg">
                      <div className="flex items-start gap-4">
                        <div className="bg-amber-100 p-3 rounded-xl border border-amber-300">
                          <FaExclamationTriangle className="text-amber-600 text-xl" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-amber-800 mb-2">
                            MVP Platform Notice
                          </h4>
                          <p className="text-amber-700 text-sm leading-relaxed">
                            This is an MVP platform focusing on product
                            discovery and enquiry management. Direct
                            transactions occur offline between verified
                            businesses with full quality assurance protocols.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Product Listings - Premium */}
                  <section id="listings" className="mb-16 scroll-mt-32">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="relative">
                        <div className="absolute inset-0 bg-purple-500 rounded-2xl blur-md opacity-20 animate-pulse"></div>
                        <div className="relative bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-2xl shadow-lg">
                          <FaBuilding className="text-2xl text-white" />
                        </div>
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">
                          2. Product Listings & Accuracy
                        </h2>
                        <p className="text-gray-600 mt-1">
                          Inventory Management & Verification
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {/* Admin Listings Card */}
                      <div className="relative bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="flex items-start gap-6">
                          <div className="bg-purple-100 p-4 rounded-2xl border border-purple-300 shadow-sm group-hover:scale-105 transition-transform duration-300">
                            <span className="text-2xl">🔒</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 text-xl mb-3">
                              Admin-Managed Listings
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                              All industrial product data, technical
                              specifications, and imagery are curated and
                              uploaded by authorized SellxStock administrators.
                              Third-party sellers cannot directly list products
                              on the platform, ensuring quality control and
                              standardization.
                            </p>
                            <div className="flex items-center gap-4 mt-4">
                              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium border border-purple-300">
                                Quality Control
                              </span>
                              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-300">
                                Standardized Data
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Accuracy Disclaimer Card */}
                      <div className="relative bg-gradient-to-br from-yellow-50 to-amber-50/50 border border-yellow-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="absolute top-6 right-6 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
                        <div className="flex items-start gap-6">
                          <div className="bg-yellow-100 p-4 rounded-2xl border border-yellow-300 shadow-sm">
                            <span className="text-2xl">⚠️</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 text-xl mb-3">
                              Accuracy Disclaimer
                            </h3>
                            <p className="text-gray-700 leading-relaxed mb-6">
                              While we maintain rigorous quality control,
                              SellxStock does not guarantee real-time
                              availability, pricing accuracy, or condition
                              verification of listed industrial materials.
                            </p>
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="bg-white p-4 rounded-xl border border-yellow-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                <p className="text-yellow-800 font-semibold text-sm mb-1">
                                  Material Availability
                                </p>
                                <p className="text-yellow-600 text-xs">
                                  Subject to prior sale without notice
                                </p>
                              </div>
                              <div className="bg-white p-4 rounded-xl border border-yellow-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                <p className="text-yellow-800 font-semibold text-sm mb-1">
                                  Technical Specifications
                                </p>
                                <p className="text-yellow-600 text-xs">
                                  Verify before procurement
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Confidentiality Card */}
                      <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50/50 border border-blue-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="flex items-start gap-6">
                          <div className="bg-blue-100 p-4 rounded-2xl border border-blue-300 shadow-sm">
                            <FaUserLock className="text-blue-600 text-2xl" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 text-xl mb-3">
                              Business Confidentiality
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                              Seller identities and company information remain
                              confidential throughout the platform. All business
                              communications are managed through SellxStocks
                              secure admin interface with encrypted data
                              transmission.
                            </p>
                            <div className="flex items-center gap-3 mt-4">
                              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium border border-green-300">
                                Encrypted
                              </span>
                              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-300">
                                Secure
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Continue with other sections... */}

                  {/* Premium Contact Section */}
                  <section id="contact" className="mb-8 scroll-mt-32">
                    <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 rounded-3xl p-10 text-white overflow-hidden">
                      {/* Background Pattern */}
                      <div
                        className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage: `radial-gradient(circle at 20% 80%, #ffffff 2px, transparent 0)`,
                          backgroundSize: "30px 30px",
                        }}
                      ></div>
                      <div className="relative">
                        <h2 className="text-3xl font-bold mb-8 text-center">
                          Industrial Business Support
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                          <div className="text-center group">
                            <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                              <FaEnvelope className="text-2xl text-blue-200" />
                            </div>
                            <h3 className="font-semibold mb-3 text-lg">
                              Email Support
                            </h3>
                            <a
                              href="mailto:stocksell2025@gmail.com"
                              className="text-blue-100 hover:text-white transition-colors duration-300 font-medium"
                            >
                              stocksell2025@gmail.com
                            </a>
                          </div>
                          <div className="text-center group">
                            <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                              <FaGlobe className="text-2xl text-blue-200" />
                            </div>
                            <h3 className="font-semibold mb-3 text-lg">
                              Platform
                            </h3>
                            <a
                              href="https://www.sellxstock.com"
                              className="text-blue-100 hover:text-white transition-colors duration-300 font-medium"
                              target="_blank"
                            >
                              www.sellxstock.com
                            </a>
                          </div>
                          <div className="text-center group">
                            <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                              <FaIndustry className="text-2xl text-blue-200" />
                            </div>
                            <h3 className="font-semibold mb-3 text-lg">
                              Response Time
                            </h3>
                            <p className="text-blue-100 font-medium">
                              24-48 Business Hours
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
