import {
  FaShieldAlt,
  FaClock,
  FaUsers,
  FaStar,
  FaCheckCircle,
  FaTrophy,
  FaHandshake,
  FaIndustry,
  FaChartLine,
  FaAward,
  FaRocket,
  FaCog,
  FaWarehouse,
  FaTruck,
  FaRecycle,
} from "react-icons/fa";
import type { Metadata } from "next";
import EnquireForm from "../components/EnquireForm";

export const metadata: Metadata = {
  title:
    "Industrial Scrap Trading Platform | SellXStock - Premium Metal Exchange",
  description:
    "Get premium competitive quotes from 500+ verified industrial scrap buyers. Best prices guaranteed with 24/7 professional service and secure transactions.",
  metadataBase: new URL("https://sellxstock.com"),
  alternates: {
    canonical: "https://sellxstock.com/inquiry",
  },
  openGraph: {
    title: "Industrial Scrap Trading Platform | SellXStock Pro",
    description:
      "Connect with India's largest industrial scrap buyers network. Get multiple competitive quotes with guaranteed best pricing and professional service.",
    url: "https://sellxstock.com/inquiry",
    siteName: "SellXStock",
    images: [
      {
        url: "https://sellxstock.com/og-industrial-banner.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Scrap Trading | SellXStock",
    description:
      "Premium scrap trading platform with verified buyers and guaranteed best prices.",
    images: ["https://sellxstock.com/og-industrial-banner.jpg"],
  },
};

// Enhanced Industry Stats with Icons
const industryStats = [
  {
    value: "10,000+",
    label: "Industrial Partners",
    icon: <FaIndustry className="text-blue-400 text-lg" />,
    color: "from-blue-500 to-cyan-500",
  },
  {
    value: "₹200Cr+",
    label: "Annual Turnover",
    icon: <FaChartLine className="text-green-400 text-lg" />,
    color: "from-green-500 to-emerald-500",
  },
  {
    value: "500+",
    label: "Verified Buyers",
    icon: <FaShieldAlt className="text-purple-400 text-lg" />,
    color: "from-purple-500 to-pink-500",
  },
  {
    value: "24/7",
    label: "Support",
    icon: <FaClock className="text-amber-400 text-lg" />,
    color: "from-amber-500 to-orange-500",
  },
];

// Premium Features with Industry Focus
const premiumFeatures = [
  {
    icon: <FaShieldAlt className="text-white text-xl" />,
    title: "Verified Industrial Buyers",
    description:
      "500+ authenticated industrial buyers with complete GST and quality verification",
    bgColor: "bg-gradient-to-br from-emerald-500 to-teal-600",
    borderColor: "border-emerald-100",
  },
  {
    icon: <FaTrophy className="text-white text-xl" />,
    title: "Best Price Guarantee",
    description:
      "20-25% higher than market rates with our premium buyer network",
    bgColor: "bg-gradient-to-br from-blue-500 to-indigo-600",
    borderColor: "border-blue-100",
  },
  {
    icon: <FaRocket className="text-white text-xl" />,
    title: "Instant Response",
    description: "Multiple premium quotes within 60 minutes guaranteed",
    bgColor: "bg-gradient-to-br from-purple-500 to-pink-600",
    borderColor: "border-purple-100",
  },
  {
    icon: <FaHandshake className="text-white text-xl" />,
    title: "Secure Transactions",
    description:
      "Complete documentation & escrow protection for all transactions",
    bgColor: "bg-gradient-to-br from-amber-500 to-orange-600",
    borderColor: "border-amber-100",
  },
];

// Industry Materials with Icons
const materialsWeBuy = [
  {
    name: "Steel & Iron Scrap",
    icon: <FaCog className="text-slate-600" />,
    category: "Ferrous",
  },
  {
    name: "Aluminum Alloys",
    icon: <FaIndustry className="text-blue-500" />,
    category: "Non-Ferrous",
  },
  {
    name: "Copper & Brass",
    icon: <FaChartLine className="text-amber-600" />,
    category: "Non-Ferrous",
  },
  {
    name: "Stainless Steel",
    icon: <FaWarehouse className="text-gray-400" />,
    category: "Ferrous",
  },
  {
    name: "Industrial Machinery",
    icon: <FaCog className="text-green-500" />,
    category: "Heavy",
  },
  {
    name: "Electronic Waste",
    icon: <FaRecycle className="text-purple-500" />,
    category: "E-Waste",
  },
  {
    name: "Automotive Scrap",
    icon: <FaTruck className="text-red-500" />,
    category: "Automotive",
  },
  {
    name: "Construction Scrap",
    icon: <FaIndustry className="text-yellow-600" />,
    category: "Construction",
  },
];

// Industrial Process Steps
const processSteps = [
  {
    step: "01",
    title: "Submit Industrial Details",
    desc: "Provide comprehensive material specifications and quantities",
    icon: "📋",
    color: "from-blue-500 to-cyan-500",
  },
  {
    step: "02",
    title: "Receive Competitive Quotes",
    desc: "Get 8-10 verified offers from premium industrial buyers",
    icon: "💰",
    color: "from-green-500 to-emerald-500",
  },
  {
    step: "03",
    title: "Select Industrial Partner",
    desc: "Choose from curated list of certified industrial partners",
    icon: "🏭",
    color: "from-purple-500 to-pink-500",
  },
  {
    step: "04",
    title: "Complete Secure Transaction",
    desc: "Finalize with complete documentation and secure payment",
    icon: "🛡️",
    color: "from-amber-500 to-orange-500",
  },
];

export default async function EnquirePage({
  searchParams,
}: {
  searchParams?: Promise<{ productId?: string; slug?: string }>;
}) {
  const resolvedParams = await searchParams;
  const productId = resolvedParams?.productId ?? "industrial_enquiry";
  const slug = resolvedParams?.slug ?? "industrial_enquiry";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-25 to-indigo-50">
      {/* Industrial Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        {/* Industrial Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-600/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay opacity-15"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left space-y-8">
              {/* Industrial Trust Badge */}
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-lg rounded-2xl px-6 py-3 border border-white/20 shadow-xl">
                <FaAward className="text-amber-400 text-xl" />
                <span className="text-sm font-semibold text-blue-100">
                  ISO 9001:2015 Certified Industrial Platform
                </span>
              </div>

              <div className="space-y-6">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  Industrial Scrap
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 block">
                    Trading Platform
                  </span>
                </h1>

                <p className="text-xl text-blue-100 leading-relaxed max-w-2xl">
                  Connect with India&apos;s largest network of verified
                  industrial scrap buyers. Get multiple competitive quotes with
                  guaranteed premium pricing and professional service.
                </p>
              </div>

              {/* Enhanced Industry Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {industryStats.map((stat, index) => (
                  <div
                    key={index}
                    className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="flex justify-center mb-2">{stat.icon}</div>
                    <div className="text-xl lg:text-2xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-blue-200 text-xs font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Industrial Quick Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 group hover:bg-white/15 transition-all duration-300">
                  <div className="flex items-center gap-2 text-green-400 mb-2">
                    <FaCheckCircle />
                    <span className="font-semibold text-sm">
                      Free Industrial Valuation
                    </span>
                  </div>
                  <p className="text-blue-100 text-xs">
                    Professional assessment with detailed reporting
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 group hover:bg-white/15 transition-all duration-300">
                  <div className="flex items-center gap-2 text-cyan-400 mb-2">
                    <FaTrophy />
                    <span className="font-semibold text-sm">
                      Best Price Guarantee
                    </span>
                  </div>
                  <p className="text-blue-100 text-xs">
                    20-25% higher than market rates
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Industrial Form */}
            <div className="relative ml-20">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl flex justify-center items-center">
                <EnquireForm
                  productId={productId}
                  slug={slug}
                  variant="inline"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Materials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industrial Materials We
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                {" "}
                Process
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive range of industrial scrap materials with
              professional handling, quality assessment, and premium pricing
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {materialsWeBuy.map((material, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-xl p-6 text-center border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-2xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  {material.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-sm lg:text-base mb-2">
                  {material.name}
                </h3>
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  {material.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Features Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                SellXStock Pro?
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Industry-leading platform with premium features designed for
              industrial scrap trading professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {premiumFeatures.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div
                  className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Process Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industrial{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Trading Process
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Streamlined 4-step professional process for industrial-grade scrap
              trading
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                {/* Connecting Line */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-12 left-3/4 w-full h-1 bg-gray-200 -z-10">
                    <div
                      className={`h-full bg-gradient-to-r ${step.color} rounded-full`}
                    ></div>
                  </div>
                )}

                <div className="relative mb-6">
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border">
                    <span className="text-xs font-bold text-gray-700">
                      {step.step}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial CTA Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white py-20 overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605902711622-cfb43c44367f?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-700/40 via-teal-800/40 to-slate-900/80"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg rounded-full px-5 py-2 mb-6 border border-emerald-300/20 shadow-lg">
              <FaTrophy className="text-amber-300" />
              <span className="text-sm font-semibold text-emerald-100 tracking-wide">
                Premium Industrial Service
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Ready for
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 drop-shadow-[0_2px_10px_rgba(0,255,200,0.25)]">
                Industrial Scrap Trading?
              </span>
            </h2>

            {/* Sub-Heading */}
            <p className="text-xl text-emerald-100/90 mb-10 leading-relaxed max-w-3xl mx-auto">
              SellXStock connects you with verified industrial buyers across
              India. Get the best prices, instant responses, and secure
              enterprise-grade trading.
            </p>

            {/* Trusted Badges */}
            <div className="flex justify-center gap-4 mb-12 flex-nowrap">
              {[
                "GST Verified Businesses",
                "Secure Escrow Payments",
                "24/7 Industrial Support",
                "Certified Quality Assurance",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-emerald-200/20 whitespace-nowrap"
                >
                  <FaCheckCircle className="text-emerald-400 text-sm" />
                  <span className="text-sm text-emerald-100 whitespace-nowrap">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Premium Form Container */}
            <div
              className="bg-white/10 rounded-3xl p-10 border border-emerald-300/20 shadow-2xl 
               hover:shadow-emerald-400/20 
               transition-all duration-500"
            >
              <div className="w-full flex justify-center items-start mx-auto">
                <EnquireForm
                  productId={productId}
                  slug={slug}
                  showWhatsapp={false}
                  variant="inline"
                />
              </div>
            </div>

            {/* Bottom Note */}
            <div className="mt-8 text-center">
              <p className="text-emerald-200/80 text-sm tracking-wide">
                Trusted by Industrial Plants, Manufacturing Units & Recycling
                Corporations Across India
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
