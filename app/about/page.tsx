import type { Metadata } from "next";
import { FaShieldAlt, FaUsers, FaRocket, FaAward, FaHandshake } from "react-icons/fa";
import EnquireForm from "../components/EnquireForm";
import SeoHead from "../(seo)/SeoHead";

export const metadata: Metadata = {
  title: "About SellXStock - India's Leading B2B Scrap Marketplace",
  description: "SellXStock is India’s leading B2B platform for buying and selling industrial scrap including construction, electrical and mechanical materials.",
  keywords: [
    "about SellXStock",
    "scrap marketplace India", 
    "B2B scrap trading",
    "industrial scrap platform",
    "construction scrap",
    "MEP materials marketplace",
    "verified scrap buyers",
    "secure scrap trading"
  ],
  openGraph: {
    title: "About SellXStock - India's Leading B2B Scrap Marketplace",
    description: "Secure platform for industrial scrap trading with verified partners. Best prices for construction, electrical, mechanical materials.",
    url: "https://www.sellxstock.com/about",
    type: "website",
    locale: "en_IN",
    siteName: "SellXStock",
    images: [
      {
        url: "https://www.sellxstock.com/og-about.jpg",
        width: 1200,
        height: 630,
        alt: "About SellXStock - Industrial Scrap Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About SellXStock - India's Leading B2B Scrap Marketplace",
    description: "Secure platform for industrial scrap trading with verified partners.",
    images: ["https://www.sellxstock.com/og-about.jpg"],
  },
  alternates: {
    canonical: "https://www.sellxstock.com/about",
  },
};

// Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage", 
  "name": "About SellXStock",
  "description": "India's trusted B2B platform for industrial scrap materials trading",
  "url": "https://www.sellxstock.com/about",
  "mainEntity": {
    "@type": "Organization",
    "name": "SellXStock",
    "description": "B2B Scrap Marketplace for industrial materials",
    "url": "https://www.sellxstock.com",
    "logo": "https://www.sellxstock.com/logo.png",
    "foundingDate": "2024",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "S-33/S-46, 2nd Floor, Fantasia Business Park",
      "addressLocality": "Vashi, Navi Mumbai",
      "addressRegion": "Maharashtra", 
      "postalCode": "400703",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-70219-80864",
      "contactType": "customer service",
      "email": "stockeel2025@gmail.com"
    }
  }
};

export interface EnquireFormProps {
  productId?: string;
  slug?: string;
  showWhatsapp?: boolean;
  variant?: "default" | "compact";
}

export default function AboutPage() {
  return (
    <>
    <SeoHead
  title="About SellXStock - India's Leading B2B Scrap Marketplace"
  description="SellXStock is India’s leading B2B platform for buying and selling industrial scrap including construction, electrical and mechanical materials."
  canonical="https://www.sellxstock.com/about"
/>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section - Industrial Colors */}
        <section className="relative bg-gradient-to-r from-gray-900 via-blue-900 to-gray-800 text-white py-20 px-6">
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative max-w-6xl mx-auto text-center">
            {/* H1 Tag - Fixed */}
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              About <span className="text-yellow-400">SellXStock</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed max-w-4xl mx-auto">
              India&apos;s Premier B2B Platform for Industrial Scrap Materials Trading
            </p>
            <div className="bg-yellow-500/20 backdrop-blur-sm p-6 rounded-2xl border border-yellow-400/30">
              <p className="text-lg font-semibold text-yellow-100">
                Transforming Industrial Scrap Trading with Technology, Trust, and Transparency
              </p>
            </div>
          </div>
        </section>

        {/* Company Overview */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Revolutionizing Scrap Trading in India
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                <strong className="text-blue-600">SellXStock</strong> is India&apos;s fastest-growing B2B marketplace dedicated to 
                industrial scrap materials. We bridge the gap between scrap generators and 
                verified buyers, creating a seamless, secure, and efficient trading ecosystem.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Our platform serves major industries including construction, electrical, 
                mechanical, plumbing, and manufacturing sectors across India.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center bg-blue-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600 text-sm">Verified Partners</div>
                </div>
                <div className="text-center bg-green-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-600 mb-2">10,000+</div>
                  <div className="text-gray-600 text-sm">Tons Traded</div>
                </div>
                <div className="text-center bg-purple-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-purple-600 mb-2">₹50Cr+</div>
                  <div className="text-gray-600 text-sm">Transaction Value</div>
                </div>
                <div className="text-center bg-orange-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-orange-600 mb-2">24/7</div>
                  <div className="text-gray-600 text-sm">Support</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h3>
              <div className="space-y-4">
                {[
                  { icon: <FaShieldAlt className="text-blue-500" />, title: "Trust & Security", desc: "Verified partners and secure transactions" },
                  { icon: <FaRocket className="text-green-500" />, title: "Innovation", desc: "Cutting-edge technology for seamless trading" },
                  { icon: <FaHandshake className="text-purple-500" />, title: "Transparency", desc: "Clear pricing and honest dealings" },
                  { icon: <FaUsers className="text-orange-500" />, title: "Partnership", desc: "Building long-term business relationships" }
                ].map((value, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                    <div className="text-2xl">{value.icon}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{value.title}</h4>
                      <p className="text-gray-600 text-sm">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-gray-100 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-500">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <FaRocket className="text-blue-600 text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To revolutionize industrial scrap trading in India by providing a secure, 
                  transparent, and efficient digital marketplace that empowers businesses 
                  to maximize value from their scrap materials while promoting sustainable 
                  practices and circular economy.
                </p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-green-500">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                  <FaAward className="text-green-600 text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To become India&apos;s most trusted B2B platform for industrial scrap materials, 
                  setting new standards in transparency, security, and customer satisfaction 
                  while driving sustainable growth in the recycling and scrap industry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SellXStock?
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Discover the unique advantages that make us the preferred choice for industrial scrap trading
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🏭",
                title: "Industrial Focus",
                description: "Dedicated platform for industrial scrap materials and machinery"
              },
              {
                icon: "🔒", 
                title: "Verified Partners",
                description: "All buyers and sellers undergo strict verification process"
              },
              {
                icon: "💸",
                title: "Best Market Prices",
                description: "Get competitive quotes from multiple verified buyers"
              },
              {
                icon: "⚡",
                title: "Quick Response",
                description: "Receive quotes and responses within hours, not days"
              },
              {
                icon: "🛡️",
                title: "Secure Platform",
                description: "End-to-end secure platform with encrypted communications"
              },
              {
                icon: "🚚",
                title: "Logistics Support",
                description: "Pan-India logistics coordination for material movement"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:border-blue-500 group">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="bg-gradient-to-r from-blue-900 to-gray-800 text-white py-16 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">Industries We Serve</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Construction",
                "Electrical", 
                "Mechanical",
                "Plumbing",
                "Manufacturing",
                "Automotive",
                "Infrastructure",
                "Renewable Energy"
              ].map((industry, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:bg-white/20 transition-colors">
                  <div className="font-semibold">{industry}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-6 bg-gray-900 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Scrap Trading?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join India&apos;s most trusted B2B scrap marketplace and experience seamless, secure trading
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <EnquireForm productId="about-page" slug="about" />
              <a
                href="/contact"
                className="bg-transparent hover:bg-white/10 text-white border border-white px-8 py-4 rounded-xl font-bold text-lg transition-colors duration-300"
              >
                Contact Our Team
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}