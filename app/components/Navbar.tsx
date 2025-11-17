"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Home,
  Info,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { LoadScript, StandaloneSearchBox } from "@react-google-maps/api";
import { useSearch } from "./context/SearchContext";
import { locationDataIndiaCity } from "@/utils/locationData";
import { FaRecycle } from "react-icons/fa";
interface Product {
  productId: string;
  name: string;
  category: string;
  subCategory: string;
  specification?: string;
  description?: string;
  quantity: number;
  quantityUnit: string;
  price: number;
}

interface SubCategory {
  name: string;
  href: string;
}

interface Category {
  name: string;
  subcategories: SubCategory[];
}

const categories: Category[] = [
  {
    name: "steel",
    subcategories: [
      { name: "Mild Steel", href: "/products/category/steel/mild-steel" },
      { name: "Stainless Steel", href: "/products/category/steel/stainless-steel" },
      { name: "Carbon Steel", href: "/products/category/steel/carbon-steel" },
      { name: "Alloy Steel", href: "/products/category/steel/alloy-steel" },
      { name: "Steel Rods", href: "/products/category/steel/steel-rods" },
      { name: "Steel Sheets", href: "/products/category/steel/steel-sheets" },
      { name: "Steel Coils", href: "/products/category/steel/steel-coils" },
      { name: "Steel Beams", href: "/products/category/steel/steel-beams" },
      { name: "Steel Channels", href: "/products/category/steel/steel-channels" },
    ],
  },
  {
    name: "cement",
    subcategories: [
      { name: "OPC Cement", href: "/products/category/cement/opc-cement" },
      { name: "PPC Cement", href: "/products/category/cement/ppc-cement" },
      { name: "White Cement", href: "/products/category/cement/white-cement" },
      { name: "Ready Mix Concrete", href: "/products/category/cement/ready-mix-concrete" },
      { name: "Clinker", href: "/products/category/cement/clinker" },
    ],
  },
  {
    name: "electrical",
    subcategories: [
      { name: "Wires", href: "/products/category/electrical/wires" },
      { name: "Cables", href: "/products/category/electrical/cables" },
      { name: "Switches", href: "/products/category/electrical/switches" },
      { name: "Transformers", href: "/products/category/electrical/transformers" },
      { name: "Circuit Breakers", href: "/products/category/electrical/circuit-breakers" },
      { name: "Panels", href: "/products/category/electrical/panels" },
      { name: "Motors", href: "/products/category/electrical/motors" },
    ],
  },
  {
    name: "pipes",
    subcategories: [
      { name: "MS Pipes", href: "/products/category/pipes/ms-pipes" },
      { name: "SS Pipes", href: "/products/category/pipes/ss-pipes" },
      { name: "PVC Pipes", href: "/products/category/pipes/pvc-pipes" },
      { name: "HDPE Pipes", href: "/products/category/pipes/hdpe-pipes" },
      { name: "Copper Pipes", href: "/products/category/pipes/copper-pipes" },
      { name: "Aluminium Pipes", href: "/products/category/pipes/aluminium-pipes" },
    ],
  },
];

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState({ lat: 0, lng: 0 });
  const [products, setProducts] = useState<Product[]>([]);
  const [hoverCategory, setHoverCategory] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState<string | null>(null);
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
  const [locationSuggestions, setLocationSuggestions] = useState<typeof locationDataIndiaCity>([]);
  const { setSearchQuery, setLocation: setGlobalLocation } = useSearch();
  const [input, setInput] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isLocationFocused, setIsLocationFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(input);
    setFilteredProducts([]);
  };

  const handleSuggestionClick = (productName: string) => {
    setInput(productName);
    setSearchQuery(productName);
    setFilteredProducts([]);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = `/products?page=1&limit=12`;
        if (query) url += `&q=${encodeURIComponent(query)}`;
        if (location) url += `&location=${encodeURIComponent(location)}`;
        if (coords.lat && coords.lng) url += `&lat=${coords.lat}&lng=${coords.lng}`;

        const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
          cache: "no-store",
        }).then((res) => res.json());
        setProducts(data.items || []);

        if (query.trim() !== "") {
          const filtered = data.items.filter((p: Product) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase()) ||
            p.subCategory.toLowerCase().includes(query.toLowerCase())
          );
          setFilteredProducts(filtered.slice(0, 3));
        } else {
          setFilteredProducts([]);
        }
      } catch (err) {
        console.error(err);
      }
    };

    const timeout = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timeout);
  }, [coords, query, location]);

  const handleInputChange = (value: string) => {
    setInput(value);
    setQuery(value);

    if (value.trim() === "") {
      setFilteredProducts([]);
      setSearchQuery("");
    } else {
      const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(value.toLowerCase()) ||
        p.category.toLowerCase().includes(value.toLowerCase()) ||
        p.subCategory.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredProducts(filtered.slice(0, 3));
    }
  };

  const handleInputChangeLocation = (value: string) => {
    setLocation(value);

    if (value.trim() === "") {
      setLocationSuggestions([]);
      setCoords({ lat: 0, lng: 0 });
      setGlobalLocation("");
    } else {
      const filtered = locationDataIndiaCity.filter((loc) =>
        loc.name.toLowerCase().includes(value.toLowerCase())
      );
      setLocationSuggestions(filtered.slice(0, 3));

      const match = filtered.find(
        (loc) => loc.name.toLowerCase() === value.toLowerCase()
      );
      if (match) {
        setCoords({ lat: match.lat, lng: match.lng });
        setGlobalLocation(match.name);
      }
    }
  };

  const handlePlacesChanged = () => {
    const places = searchBoxRef.current?.getPlaces();
    if (places && places.length > 0) {
      const place = places[0];
      const lat = place.geometry?.location?.lat() || 0;
      const lng = place.geometry?.location?.lng() || 0;
      setLocation(place.formatted_address || "");
      let city = "";
      const cityComponent = place.address_components?.find((c) =>
        c.types.includes("locality")
      );
      if (cityComponent) {
        city = cityComponent.long_name;
      } else {
        city = place.formatted_address || "";
      }
      setLocation(city);
      setCoords({ lat, lng });
      setGlobalLocation(city);
    }
  };

  const handleLogoClick = () => {
    setSearchQuery("");
    setLocation("");
    setMobileMenuOpen(false);
  };

  const toggleMobileCategory = (categoryName: string) => {
    setMobileCategoryOpen(
      mobileCategoryOpen === categoryName ? null : categoryName
    );
  };

  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}
      libraries={["places"]}
    >
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200"
      >
        <div className="max-w-8xl mx-auto">
          {/* Top Bar - Main Navigation */}
          <div className="flex items-center justify-between px-3 sm:px-4 py-3 lg:px-6 lg:py-4">
            
            {/* Left Side - Logo + Location */}
            <div className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
              {/* Logo */}
              <Link
                href="/"
                onClick={handleLogoClick}
                className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
              >
  <div className="flex items-center space-x-2 group cursor-pointer px-3 py-2 rounded-xl ">

  {/* LOGO */}
  <div className="relative flex-shrink-0">
    <div className="w-12 h-12 rounded-full 
                    bg-gradient-to-br from-blue-600 via-cyan-500 to-green-500
                    flex items-center justify-center 
                    shadow-lg transition-all duration-700 
                    group-hover:scale-100 group-hover:rotate-3
                    group-hover:shadow-2xl group-hover:shadow-cyan-500/40
                    hover:animate-spin-slow">
      <FaRecycle className="text-white text-2xl drop-shadow-lg 
                           transition-transform duration-1000 
                           group-hover:rotate-180" />
    </div>

    {/* GLOW EFFECT */}
    <div className="absolute inset-0 rounded-full 
                    bg-gradient-to-r from-cyan-400/20 to-green-400/20
                    blur-md opacity-0 group-hover:opacity-100
                    transition-opacity duration-1000 -z-10"></div>
  </div>

  {/* TEXT */}
  <div className="flex flex-col leading-tight">
    <div className="relative">
      <h2 className="font-bold text-[15px] text-gray-800 tracking-tight
                     transition-all duration-500 
                     group-hover:bg-gradient-to-r group-hover:from-cyan-700 group-hover:to-green-700
                     group-hover:bg-clip-text group-hover:text-transparent">
        SellXStock
      </h2>
      <div className="absolute bottom-0 left-0 w-0 h-0.5 
                      bg-gradient-to-r from-cyan-500 to-green-500
                      group-hover:w-full transition-all duration-700 ease-out
                      rounded-full"></div>
    </div>
    <p className="text-[9px] text-gray-500 font-medium uppercase tracking-wide
                  transition-all duration-500 delay-150
                  group-hover:text-cyan-600 group-hover:translate-x-1">
      B2B Scrap Platform
    </p>
  </div>
</div>

              </Link>

              {/* Location - Hidden on mobile, visible on tablet & desktop */}
              <div className="hidden md:block relative w-40 lg:w-48 xl:w-56">
                <StandaloneSearchBox
                  onLoad={(ref) => (searchBoxRef.current = ref)}
                  onPlacesChanged={handlePlacesChanged}
                >
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 lg:w-5 lg:h-5" />
                    <input
                      type="text"
                      placeholder="Enter location..."
                      value={location}
                      onChange={(e) => handleInputChangeLocation(e.target.value)}
                      onFocus={() => setIsLocationFocused(true)}
                      onBlur={() => setTimeout(() => setIsLocationFocused(false), 200)}
                      className="w-full border border-gray-300 rounded-xl pl-9 lg:pl-10 pr-3 lg:pr-4 py-2 lg:py-3 text-sm lg:text-base text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400"
                    />

                    <AnimatePresence>
                      {isLocationFocused && locationSuggestions.length > 0 && (
                        <motion.ul
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute z-50 top-full left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg mt-2 overflow-hidden"
                        >
                          {locationSuggestions.map((loc) => (
                            <motion.li
                              key={loc.id}
                              whileHover={{ scale: 1.02, backgroundColor: "#f8fafc" }}
                              className="px-3 lg:px-4 py-2 lg:py-3 text-sm lg:text-base text-gray-600 cursor-pointer border-b border-gray-100 last:border-b-0 transition-all duration-200"
                              onClick={() => {
                                setLocation(loc.name);
                                setGlobalLocation(loc.name);
                                setLocationSuggestions([]);
                              }}
                            >
                              <div className="flex items-center gap-2">
                                <MapPin className="w-3 h-3 lg:w-4 lg:h-4 text-blue-500" />
                                {loc.name}
                              </div>
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </StandaloneSearchBox>
              </div>
            </div>

            {/* Middle - Search Bar - Hidden on mobile, visible on tablet & desktop */}
            <div className="hidden md:flex items-center justify-center flex-1 max-w-xl lg:max-w-2xl mx-4 lg:mx-8">
              <div className="relative w-full">
                <form onSubmit={handleSubmit} className="relative">
                  <Search className="absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 lg:w-5 lg:h-5" />
                  <input
                    type="text"
                    placeholder="Search for products or categories..."
                    value={input}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                    className="w-full border border-gray-300 rounded-xl pl-10 lg:pl-12 pr-3 lg:pr-4 py-2 lg:py-3 text-sm lg:text-base text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 shadow-sm"
                  />

                  <AnimatePresence>
                    {isSearchFocused && filteredProducts.length > 0 && (
                      <motion.ul
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 top-full left-0 w-full bg-white border border-gray-200 rounded-xl shadow-xl mt-2 overflow-hidden"
                      >
                        {filteredProducts.map((p, index) => (
                          <motion.li
                            key={p.productId}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.02, backgroundColor: "#f0f9ff" }}
                            className="px-3 lg:px-4 py-2 lg:py-3 cursor-pointer border-b border-gray-100 last:border-b-0 transition-all duration-200 group"
                            onClick={() => handleSuggestionClick(p.name)}
                          >
                            <div className="font-medium text-sm lg:text-base text-gray-800 group-hover:text-blue-600 transition-colors">
                              {p.name}
                            </div>
                            <div className="text-xs lg:text-sm text-gray-500 capitalize mt-1">
                              {p.category} • {p.subCategory}
                            </div>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>

            {/* Right Side - Navigation Links */}
            <div className="flex items-center gap-4 lg:gap-6">
              
              {/* Desktop Navigation - Hidden on mobile & tablet */}
              <div className="hidden lg:flex items-center gap-4 xl:gap-6">
                
                
                {/* Products Dropdown */}
                <motion.div
                  className="relative group"
                  onMouseEnter={() => setHoverCategory("products")}
                  onMouseLeave={() => setHoverCategory(null)}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm xl:text-base cursor-pointer">
                    <span>Products</span>
                    <motion.div
                      animate={{ rotate: hoverCategory === "products" ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {hoverCategory === "products" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 min-w-[800px] p-6 z-50"
                      >
                        <div className="grid grid-cols-4 gap-6">
                          {categories.map((category, index) => (
                            <motion.div
                              key={category.name}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="space-y-3"
                            >
                              <Link
                                href={`/products/category/${category.name}`}
                                className="font-semibold text-gray-800 hover:text-blue-600 transition-colors block pb-2 border-b border-gray-100 hover:border-blue-200 text-base"
                                onClick={() => setHoverCategory(null)}
                              >
                                {category.name.charAt(0).toUpperCase() + category.name.slice(1)}
                              </Link>
                              <div className="space-y-2">
                                {category.subcategories.map((subcategory, subIndex) => (
                                  <motion.div
                                    key={subcategory.name}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 + subIndex * 0.05 }}
                                  >
                                    <Link
                                      href={subcategory.href}
                                      className="block text-sm text-gray-600 hover:text-blue-600 hover:translate-x-2 transition-all duration-200 py-1"
                                      onClick={() => setHoverCategory(null)}
                                    >
                                      {subcategory.name}
                                    </Link>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm xl:text-base">
                  About
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm xl:text-base">
                  Contact
                </Link>
                <Link href="/inquiry" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm xl:text-base">
                   inquiry
                </Link>
              </div>

              {/* Mobile Menu Button - Visible on mobile & tablet */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="lg:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Mobile Search & Location Bar */}
          <div className="md:hidden px-3 sm:px-4 py-3 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center gap-2">
              {/* Mobile Search */}
              <div className="flex-1 relative">
                <form onSubmit={handleSubmit} className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search products or categories..."
                    value={input}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                    className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />

                  <AnimatePresence>
                    {isSearchFocused && filteredProducts.length > 0 && (
                      <motion.ul
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 top-full left-0 w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-1 overflow-hidden"
                      >
                        {filteredProducts.map((p, index) => (
                          <motion.li
                            key={p.productId}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.02, backgroundColor: "#f0f9ff" }}
                            className="px-3 py-2 cursor-pointer border-b border-gray-100 last:border-b-0 transition-all duration-200 group"
                            onClick={() => handleSuggestionClick(p.name)}
                          >
                            <div className="font-medium text-sm text-gray-800 group-hover:text-blue-600 transition-colors">
                              {p.name}
                            </div>
                            <div className="text-xs text-gray-500 capitalize mt-1">
                              {p.category} • {p.subCategory}
                            </div>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </form>
              </div>

              {/* Mobile Location */}
              <div className="relative w-32">
                <MapPin className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => handleInputChangeLocation(e.target.value)}
                  onFocus={() => setIsLocationFocused(true)}
                  onBlur={() => setTimeout(() => setIsLocationFocused(false), 200)}
                  className="w-full border border-gray-300 rounded-lg pl-8 pr-2 py-2 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />

                <AnimatePresence>
                  {isLocationFocused && locationSuggestions.length > 0 && (
                    <motion.ul
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute z-50 top-full left-0 w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-1 overflow-hidden"
                    >
                      {locationSuggestions.map((loc) => (
                        <motion.li
                          key={loc.id}
                          whileHover={{ scale: 1.02, backgroundColor: "#f8fafc" }}
                          className="px-3 py-2 text-sm text-gray-600 cursor-pointer border-b border-gray-100 last:border-b-0 transition-all duration-200"
                          onClick={() => {
                            setLocation(loc.name);
                            setGlobalLocation(loc.name);
                            setLocationSuggestions([]);
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 text-blue-500" />
                            {loc.name}
                          </div>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden bg-white border-t border-gray-200 overflow-hidden"
              >
                <div className="px-3 sm:px-4 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
                  
                  <Link href="/" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 py-3 transition-colors border-b border-gray-100 text-base" onClick={() => setMobileMenuOpen(false)}>
                    <Home className="w-5 h-5" />
                    Home
                  </Link>

                  <div className="space-y-2">
                    <div className="font-semibold text-gray-800 mb-3 text-lg">Products</div>
                    {categories.map((category, index) => (
                      <div key={category.name} className="border-l-2 border-blue-200 pl-3">
                        <button
                          className="flex items-center justify-between w-full text-left text-gray-700 hover:text-blue-600 py-3 transition-colors text-base"
                          onClick={() => toggleMobileCategory(category.name)}
                        >
                          <span className="font-medium capitalize">{category.name}</span>
                          <motion.div
                            animate={{ rotate: mobileCategoryOpen === category.name ? 90 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronRight className="w-4 h-4" />
                          </motion.div>
                        </button>

                        <AnimatePresence>
                          {mobileCategoryOpen === category.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-3 space-y-1 overflow-hidden"
                            >
                              {category.subcategories.map((subcategory, subIndex) => (
                                <motion.div
                                  key={subcategory.name}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: subIndex * 0.05 }}
                                >
                                  <Link
                                    href={subcategory.href}
                                    className="block text-sm text-gray-600 hover:text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-50 transition-all duration-200"
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    {subcategory.name}
                                  </Link>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>

                  <Link href="/about" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 py-3 transition-colors border-t border-gray-100 text-base" onClick={() => setMobileMenuOpen(false)}>
                    <Info className="w-5 h-5" />
                    About
                  </Link>

                  <Link href="/contact" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 py-3 transition-colors border-t border-gray-100 text-base" onClick={() => setMobileMenuOpen(false)}>
                    <Phone className="w-5 h-5" />
                    Contact
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </LoadScript>
  );
};

export default Navbar;