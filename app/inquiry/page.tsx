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
} from "react-icons/fa";
import type { Metadata } from "next";
import EnquireForm from "../components/EnquireForm"; // Keep this import

export const metadata: Metadata = {
  title: "Industrial Scrap Enquiry | SellXStock - Premium Metal Trading Platform",
  description:
    "Get instant competitive quotes from 200+ verified industrial scrap buyers. Best prices guaranteed with 24/7 professional service and secure transactions.",
  metadataBase: new URL("https://sellxstock.com"),
  alternates: {
    canonical: "https://sellxstock.com/inquiry",
  },
  openGraph: {
    title: "Premium Industrial Scrap Enquiry | SellXStock",
    description:
      "Connect with India's top industrial scrap buyers network. Get multiple competitive quotes with guaranteed best pricing and professional service.",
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
    title: "Industrial Scrap Enquiry | SellXStock",
    description:
      "Premium scrap trading platform with verified buyers and guaranteed best prices.",
    images: ["https://sellxstock.com/og-industrial-banner.jpg"],
  },
};

// Industry stats data
const industryStats = [
  { value: "5000+", label: "Industrial Clients" },
  { value: "₹50Cr+", label: "Annual Turnover" },
  { value: "200+", label: "Verified Buyers" },
  { value: "24/7", label: "Professional Support" },
];

const premiumFeatures = [
  {
    icon: <FaShieldAlt className="text-white text-xl" />,
    title: "Verified Industrial Buyers",
    description: "200+ authenticated industrial buyers with GST verification",
    bgColor: "bg-emerald-500",
    borderColor: "border-emerald-100",
  },
  {
    icon: <FaChartLine className="text-white text-xl" />,
    title: "Best Price Guarantee",
    description: "15% higher than market rates with price protection",
    bgColor: "bg-blue-500",
    borderColor: "border-blue-100",
  },
  {
    icon: <FaClock className="text-white text-xl" />,
    title: "Instant Response",
    description: "Multiple quotes within 2 hours guaranteed",
    bgColor: "bg-purple-500",
    borderColor: "border-purple-100",
  },
  {
    icon: <FaHandshake className="text-white text-xl" />,
    title: "Secure Transactions",
    description: "Escrow protection & transparent documentation",
    bgColor: "bg-amber-500",
    borderColor: "border-amber-100",
  },
];

const materialsWeBuy = [
  "Steel & Iron Scrap",
  "Aluminum Alloys",
  "Copper & Brass",
  "Stainless Steel",
  "Industrial Machinery",
  "Electronic Waste",
  "Automotive Scrap",
  "Construction Scrap",
];

export default async function EnquirePage({
  searchParams,
}: {
  searchParams?: Promise<{ productId?: string; slug?: string }>;
}) {
  const resolvedParams = await searchParams;
  const productId = resolvedParams?.productId ?? "";
  const slug = resolvedParams?.slug ?? "";

  // Add debug logging
  console.log("EnquirePage received:", { productId, slug });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Premium Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
                <FaAward className="text-amber-400" />
                <span className="text-sm font-medium text-blue-100">
                  ISO 9001:2015 Certified Platform
                </span>
              </div>

              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                Premium Industrial
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 block">
                  {" "}
                  Scrap Trading
                </span>
              </h1>

              <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
                Connect with Indias largest network of verified industrial scrap
                buyers. Get multiple competitive quotes with guaranteed best
                pricing and professional service.
              </p>

              {/* Industry Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {industryStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-blue-200 text-xs lg:text-sm">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center gap-2 text-green-400 mb-2">
                    <FaCheckCircle />
                    <span className="font-semibold text-sm">
                      Free Valuation
                    </span>
                  </div>
                  <p className="text-blue-100 text-xs">
                    Professional assessment included
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center gap-2 text-cyan-400 mb-2">
                    <FaTrophy />
                    <span className="font-semibold text-sm">Best Price</span>
                  </div>
                  <p className="text-blue-100 text-xs">
                    Guaranteed competitive rates
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Premium Form */}
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl flex items-center justify-center">
                {/* Conditional rendering with fallback values */}
                <EnquireForm
                  productId={productId || "general_enquiry"}
                  slug={slug || "general_enquiry"}
                  variant="inline"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials We Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industrial Materials{" "}
              <span className="text-blue-600">We Process</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive range of industrial scrap materials with
              professional handling
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {materialsWeBuy.map((material, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 text-center border border-blue-100 group hover:shadow-lg transition-all duration-300"
              >
                <FaIndustry className="text-blue-500 text-xl mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-semibold text-gray-800 text-sm">
                  {material}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-blue-600">SellXStock Pro?</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Industry-leading platform with premium features for professional
              scrap trading
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {premiumFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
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

      {/* Process Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Professional <span className="text-blue-600">Process</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Streamlined 4-step process for industrial-grade scrap trading
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Submit Details",
                desc: "Fill industrial-grade enquiry form",
              },
              {
                step: "02",
                title: "Get Quotes",
                desc: "Receive 5+ competitive offers",
              },
              {
                step: "03",
                title: "Choose Partner",
                desc: "Select from verified buyers",
              },
              {
                step: "04",
                title: "Complete Deal",
                desc: "Secure transaction & payment",
              },
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <span className="text-white text-2xl font-bold">
                      {item.step}
                    </span>
                  </div>
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-blue-200 -z-10"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/95 to-indigo-800/95"></div>

        <div className="relative max-w-6xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
              <FaTrophy className="text-amber-400" />
              <span className="text-sm font-medium text-blue-100">
                Premium Industrial Service
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Ready for Premium{" "}
              <span className="text-cyan-300">Scrap Trading?</span>
            </h2>

            <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-3xl mx-auto">
              Join 5000+ industrial clients who trust SellXStock for
              professional scrap trading, guaranteed best prices, and secure
              transactions with Indias largest buyer network.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[
                "GST Verified Businesses",
                "Escrow Payment Protection",
                "24/7 Professional Support",
                "Quality Assurance",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2"
                >
                  <FaCheckCircle className="text-green-400 text-sm" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Enhanced Form Container */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl">
              <div className="max-w-2xl mx-auto">
                <EnquireForm
                  productId={productId || "general_enquiry"}
                  slug={slug || "general_enquiry"}
                  showWhatsapp={false}
                  variant="inline"
                />
              </div>
            </div>
            
            {/* Test form - you can remove this in production */}
            <div className="mt-6">
              <EnquireForm productId="premium_inquiry" slug="premium_inquiry" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}