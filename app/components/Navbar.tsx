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
    name: "Steel",
    subcategories: [
      { name: "Mild Steel", href: "/products/category/steel/Mild-Steel" },
      {
        name: "Stainless Steel",
        href: "/products/category/steel/Stainless-Steel",
      },
      { name: "Carbon Steel", href: "/products/category/steel/Carbon-Steel" },
      { name: "Alloy Steel", href: "/products/category/steel/Alloy-Steel" },
      { name: "Steel Rods", href: "/products/category/steel/Steel-Rods" },
      { name: "Steel Sheets", href: "/products/category/steel/Steel-Sheets" },
      { name: "Steel Coils", href: "/products/category/steel/Steel-Coils" },
      { name: "Steel Beams", href: "/products/category/steel/Steel-Beams" },
      {
        name: "Steel Channels",
        href: "/products/category/steel/Steel-Channels",
      },
    ],
  },
  {
    name: "Cement",
    subcategories: [
      { name: "OPC Cement", href: "/products/category/cement/OPC-Cement" },
      { name: "PPC Cement", href: "/products/category/cement/PPC-Cement" },
      { name: "White Cement", href: "/products/category/cement/White-Cement" },
      {
        name: "Ready Mix Concrete",
        href: "/products/category/cement/Ready-Mix-Concrete",
      },
      { name: "Clinker", href: "/products/category/cement/Clinker" },
    ],
  },
  {
    name: "Electrical",
    subcategories: [
      { name: "Wires", href: "/products/category/electrical/Wires" },
      { name: "Cables", href: "/products/category/electrical/Cables" },
      { name: "Switches", href: "/products/category/electrical/Switches" },
      {
        name: "Transformers",
        href: "/products/category/electrical/Transformers",
      },
      {
        name: "Circuit Breakers",
        href: "/products/category/electrical/Circuit-Breakers",
      },
      { name: "Panels", href: "/products/category/electrical/Panels" },
      { name: "Motors", href: "/products/category/electrical/Motors" },
    ],
  },
  {
    name: "Pipes",
    subcategories: [
      { name: "MS Pipes", href: "/products/category/pipes/MS-Pipes" },
      { name: "SS Pipes", href: "/products/category/pipes/SS-Pipes" },
      { name: "PVC Pipes", href: "/products/category/pipes/PVC-Pipes" },
      { name: "HDPE Pipes", href: "/products/category/pipes/HDPE-Pipes" },
      { name: "Copper", href: "/products/category/pipes/Copper" },
      { name: "Aluminium", href: "/products/category/pipes/Aluminium" },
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
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState<string | null>(
    null
  );
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
  const [locationSuggestions, setLocationSuggestions] = useState<
    typeof locationDataIndiaCity
  >([]);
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
        let url = `/products?page=1&limit=10`;
        if (query) url += `&q=${encodeURIComponent(query)}`;
        if (location) url += `&location=${encodeURIComponent(location)}`;
        if (coords.lat && coords.lng)
          url += `&lat=${coords.lat}&lng=${coords.lng}`;

        const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
          cache: "no-store",
        }).then((res) => res.json());
        setProducts(data.items || []);

        if (query.trim() !== "") {
          const filtered = data.items.filter((p: Product) =>
            p.name.toLowerCase().includes(query.toLowerCase())
          );
          setFilteredProducts(filtered.slice(0, 5));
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

    if (value.trim() === "") {
      setFilteredProducts([]);
      setSearchQuery("");
    } else {
      const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredProducts(filtered.slice(0, 5));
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
      setLocationSuggestions(filtered);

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
          <div className="flex items-center justify-between px-4 py-3 lg:px-6 lg:py-4">
            {/* Left Side: Logo & Location */}
            <div className="flex items-center gap-6 flex-1">
              {/* Logo */}
              <div className="flex items-center">
                <Link
                  href="/"
                  onClick={handleLogoClick}
                  className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
                >
                  ScrapAccess
                </Link>
              </div>

              {/* Location Input - Desktop */}
              <div className="hidden lg:block relative w-64">
                <StandaloneSearchBox
                  onLoad={(ref) => (searchBoxRef.current = ref)}
                  onPlacesChanged={handlePlacesChanged}
                >
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Enter location..."
                      value={location}
                      onChange={(e) =>
                        handleInputChangeLocation(e.target.value)
                      }
                      onFocus={() => setIsLocationFocused(true)}
                      onBlur={() =>
                        setTimeout(() => setIsLocationFocused(false), 200)
                      }
                      className="w-[80%] border border-gray-300 rounded-xl pl-10 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400"
                    />

                    <AnimatePresence>
                      {isLocationFocused && locationSuggestions.length > 0 && (
                        <motion.ul
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute z-50 top-full left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg mt-2 max-h-60 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]"
                        >
                          <div className="[&::-webkit-scrollbar]:hidden">
                            {locationSuggestions.map((loc) => (
                              <motion.li
                                key={loc.id}
                                whileHover={{
                                  scale: 1.02,
                                  backgroundColor: "#f8fafc",
                                }}
                                className="px-4 py-3 text-gray-600 cursor-pointer border-b border-gray-100 last:border-b-0 transition-all duration-200"
                                onClick={() => {
                                  setLocation(loc.name);
                                  setGlobalLocation(loc.name);
                                  setLocationSuggestions([]);
                                }}
                              >
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-blue-500" />
                                  {loc.name}
                                </div>
                              </motion.li>
                            ))}
                          </div>
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </StandaloneSearchBox>
              </div>

              {/* Middle: Search Bar */}
              <div className="hidden lg:flex items-center justify-center flex-1 max-w-2xl mx-8">
                <div className="relative w-full max-w-xl">
                  <form onSubmit={handleSubmit} className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search for products..."
                      value={input}
                      onChange={(e) => handleInputChange(e.target.value)}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() =>
                        setTimeout(() => setIsSearchFocused(false), 200)
                      }
                      className="w-lg border border-gray-300 rounded-xl pl-12 pr-4 py-3 text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 shadow-sm"
                    />

                    <AnimatePresence>
                      {isSearchFocused && filteredProducts.length > 0 && (
                        <motion.ul
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute z-50 top-full left-0 w-full bg-white border border-gray-200 rounded-xl shadow-xl mt-2 max-h-60 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]"
                        >
                          <div className="[&::-webkit-scrollbar]:hidden">
                            {filteredProducts.map((p, index) => (
                              <motion.li
                                key={p.productId}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{
                                  scale: 1.02,
                                  backgroundColor: "#f0f9ff",
                                }}
                                className="px-4 py-3 cursor-pointer border-b border-gray-100 last:border-b-0 transition-all duration-200 group"
                                onClick={() => handleSuggestionClick(p.name)}
                              >
                                <div className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                                  {p.name}
                                </div>
                                <div className="text-sm text-gray-500 capitalize mt-1">
                                  {p.category} • {p.subCategory}
                                </div>
                              </motion.li>
                            ))}
                          </div>
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </form>
                </div>
              </div>
            </div>

            {/* Right Side: Navigation Menu */}
            <div className="hidden lg:flex items-center justify-end gap-6 flex-1">
              <Link
                  href="/"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium "
                >
                  Home
              </Link>
              {/* Products Dropdown */}
              <motion.div
                className="relative group"
                onMouseEnter={() => setHoverCategory("products")}
                onMouseLeave={() => setHoverCategory(null)}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center gap-2   text-gray-700 hover:text-blue-600  transition-all duration-300 font-medium ">
                  <span>Products</span>
                  <motion.div
                    animate={{ rotate: hoverCategory === "products" ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Mega Dropdown */}
                <AnimatePresence>
                  {hoverCategory === "products" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 min-w-[800px] p-6 z-50"
                    >
                      <div className="grid grid-cols-4 gap-8">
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
                              className="font-semibold text-gray-800 hover:text-blue-600 transition-colors block pb-2 border-b border-gray-100 hover:border-blue-200"
                            >
                              {category.name}
                            </Link>

                            <div className="space-y-2">
                              {category.subcategories.map(
                                (subcategory, subIndex) => (
                                  <motion.div
                                    key={subcategory.name}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      delay: index * 0.1 + subIndex * 0.05,
                                    }}
                                  >
                                    <Link
                                      href={subcategory.href}
                                      className="block text-sm text-gray-600 hover:text-blue-600 hover:translate-x-2 transition-all duration-200 py-1"
                                    >
                                      {subcategory.name}
                                    </Link>
                                  </motion.div>
                                )
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* About Link */}
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  href="/about"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium "
                >
                  About
                </Link>
              </motion.div>

              {/* Contact Link */}
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  href="/contact"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium"
                >
                  Contact
                </Link>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="lg:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-500" />
              ) : (
                <Menu className="w-6 h-6 text-gray-500" />
              )}
            </motion.button>
          </div>

          {/* Mobile Search & Location Bar - Enhanced */}
          <div className="lg:hidden px-4 pb-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-row gap-3 items-stretch"
            >
              {/* Search Input with Independent Suggestions */}
              <div className="relative flex-1">
                <div className="bg-white rounded-xl border border-gray-300 shadow-sm">
                  <form onSubmit={handleSubmit}>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={input}
                        onChange={(e) => handleInputChange(e.target.value)}
                        onFocus={() => {
                          setIsSearchFocused(true);
                          setIsLocationFocused(false);
                        }}
                        onBlur={() =>
                          setTimeout(() => setIsSearchFocused(false), 200)
                        }
                        className="w-full bg-transparent pl-10 pr-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none text-sm rounded-xl"
                      />
                    </div>
                  </form>

                  {/* Product Search Suggestions */}
                  <AnimatePresence>
                    {isSearchFocused && filteredProducts.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden"
                      >
                        {filteredProducts.slice(0, 3).map((product, index) => (
                          <motion.div
                            key={product.productId}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="px-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-blue-50 cursor-pointer"
                            onClick={() => handleSuggestionClick(product.name)}
                          >
                            <div className="font-medium text-sm text-gray-800">
                              {product.name}
                            </div>
                            <div className="text-xs text-gray-500 capitalize mt-1">
                              {product.category} • {product.subCategory}
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Location Input with Independent Suggestions */}
              <div className="relative w-28">
                <div className="bg-white rounded-xl border border-gray-300 shadow-sm">
                  <StandaloneSearchBox
                    onLoad={(ref) => (searchBoxRef.current = ref)}
                    onPlacesChanged={handlePlacesChanged}
                  >
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) =>
                          handleInputChangeLocation(e.target.value)
                        }
                        onFocus={() => {
                          setIsLocationFocused(true);
                          setIsSearchFocused(false);
                        }}
                        onBlur={() =>
                          setTimeout(() => setIsLocationFocused(false), 200)
                        }
                        className="w-full bg-transparent pl-10 pr-3 py-3 text-gray-800 placeholder-gray-500 focus:outline-none text-sm rounded-xl"
                      />
                    </div>
                  </StandaloneSearchBox>

                  {/* Location Suggestions */}
                  <AnimatePresence>
                    {isLocationFocused && locationSuggestions.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden w-[280px]"
                      >
                        <div className="p-2">
                          {locationSuggestions
                            .slice(0, 4)
                            .map((locationItem, index) => (
                              <motion.div
                                key={locationItem.id}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="px-2 py-1 rounded-lg hover:bg-blue-50 cursor-pointer flex items-center gap-3 transition-colors duration-200"
                                onClick={() => {
                                  setLocation(locationItem.name);
                                  setGlobalLocation(locationItem.name);
                                  setLocationSuggestions([]);
                                }}
                              >
                                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                                  <MapPin className="w-4 h-4 text-blue-600" />
                                </div>
                                <span className="text-sm font-medium text-gray-800 flex-1">
                                  {locationItem.name}
                                </span>
                              </motion.div>
                            ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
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
                <div className="px-4 py-4 space-y-4">
                  {/* Mobile Navigation Links */}
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Link
                      href="/"
                      className="flex items-center gap-3 text-gray-700 hover:text-blue-600 py-3 transition-colors border-b border-gray-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Home className="w-5 h-5" />
                      Home
                    </Link>
                  </motion.div>

                  {/* Mobile Categories */}
                  <div className="space-y-2">
                    <div className="font-semibold text-gray-800 mb-3 text-lg">
                      Products
                    </div>
                    {categories.map((category, index) => (
                      <motion.div
                        key={category.name}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        className="border-l-2 border-blue-200 pl-3"
                      >
                        <button
                          className="flex items-center justify-between w-full text-left text-gray-700 hover:text-blue-600 py-3 transition-colors"
                          onClick={() => toggleMobileCategory(category.name)}
                        >
                          <span className="font-medium">{category.name}</span>
                          <motion.div
                            animate={{
                              rotate:
                                mobileCategoryOpen === category.name ? 90 : 0,
                            }}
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
                              className="ml-4 space-y-1 overflow-hidden"
                            >
                              {category.subcategories.map(
                                (subcategory, subIndex) => (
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
                                )
                            )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Link
                      href="/about"
                      className="flex items-center gap-3 text-gray-700 hover:text-blue-600 py-3 transition-colors border-t border-gray-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Info className="w-5 h-5" />
                      About
                    </Link>
                  </motion.div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.25 }}
                  >
                    <Link
                      href="/contact"
                      className="flex items-center gap-3 text-gray-700 hover:text-blue-600 py-3 transition-colors border-t border-gray-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Phone className="w-5 h-5" />
                      Contact
                    </Link>
                  </motion.div>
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
