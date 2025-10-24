"use client";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FiTrash2, FiExternalLink, FiSearch, FiMail, FiPhone, FiUser, FiCalendar, FiMessageSquare, FiPackage } from "react-icons/fi";

interface IEnquiry {
  _id: string;
  productId: string;
  slug: string;
  name: string;
  email: string;
  phone: string;
  message?: string;
  createdAt: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<IEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const limit = 9;

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1); // Reset to first page when search changes
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/enquiries?page=${page}&limit=${limit}&search=${search}`
      );
      
      if (res.data.ok) {
        setEnquiries(res.data.data);
        setTotal(res.data.meta.total);
      } else {
        throw new Error(res.data.message || "Failed to fetch enquiries");
      }
    } catch (err) {
      console.error("Failed to fetch enquiries:", err);
      toast.error( "Failed to fetch enquiries!");
    } finally {
      setLoading(false);
    }
  }, [page, search, limit]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this enquiry? This action cannot be undone.")) return;
    
    setDeletingId(id);
    try {
      const res = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/enquiries/${id}`);
      
      if (res.data.ok) {
        toast.success("Enquiry deleted successfully");
        fetchEnquiries();
      } else {
        throw new Error(res.data.message || "Failed to delete enquiry");
      }
    } catch (err) {
      console.error("Failed to delete enquiry:", err);
      toast.error( "Failed to delete enquiry");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-4 md:p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              📩 User Enquiries
            </h1>
            <p className="text-gray-600">
              Manage and review customer product enquiries
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-lg shadow-sm border">
              Total: <span className="font-semibold text-gray-800">{total}</span> enquiries
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name, email, phone, or message..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 placeholder-gray-500 text-gray-900"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl shadow-sm border border-gray-200">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-lg text-gray-600">Loading enquiries...</p>
            <p className="text-sm text-gray-500 mt-1">Please wait</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && enquiries.length === 0 && (
          <div className="flex flex-col items-center justify-center h-96 bg-white rounded-2xl shadow-sm border border-gray-200 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No enquiries found
            </h3>
            <p className="text-gray-600 max-w-md">
              {search ? 'Try adjusting your search terms' : 'No customer enquiries have been submitted yet'}
            </p>
          </div>
        )}

        {/* Enquiries Grid */}
        {!loading && enquiries.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {enquiries.map((enquiry) => (
                <div
                  key={enquiry._id}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 overflow-hidden group"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <FiUser className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg">
                            {enquiry.name}
                          </h3>
                          <p className="text-sm text-gray-600 flex items-center mt-1">
                            <FiCalendar className="h-4 w-4 mr-1" />
                            {formatDate(enquiry.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    {/* Contact Info */}
                    <div className="space-y-3">
                      <div className="flex items-center text-gray-700">
                        <FiMail className="h-4 w-4 text-blue-500 mr-3 flex-shrink-0" />
                        <a
                          href={`mailto:${enquiry.email}`}
                          className="hover:text-blue-600 hover:underline truncate"
                        >
                          {enquiry.email}
                        </a>
                      </div>
                      
                      <div className="flex items-center text-gray-700">
                        <FiPhone className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                        <a
                          href={`tel:${enquiry.phone}`}
                          className="hover:text-green-600 hover:underline"
                        >
                          {enquiry.phone}
                        </a>
                      </div>

                      {enquiry.slug && (
                        <div className="flex items-center text-gray-700">
                          <FiPackage className="h-4 w-4 text-purple-500 mr-3 flex-shrink-0" />
                          <span className="text-sm truncate">
                            Product: {enquiry.slug}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Message */}
                    {enquiry.message && (
                      <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-400">
                        <div className="flex items-center mb-2">
                          <FiMessageSquare className="h-4 w-4 text-blue-500 mr-2" />
                          <span className="text-sm font-medium text-gray-700">Message</span>
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                          {truncateText(enquiry.message, 150)}
                          {enquiry.message.length > 150 && (
                            <span className="text-blue-600 text-xs ml-1">(read more)</span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <div className="flex space-x-3">
                      <a
                        href={enquiry.slug ? `/products/${enquiry.slug}` : "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          enquiry.slug 
                            ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md cursor-pointer"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                        onClick={(e) => {
                          if (!enquiry.slug) {
                            e.preventDefault();
                            toast.error("Product link not available");
                          }
                        }}
                      >
                        <FiExternalLink className="h-4 w-4" />
                        View Product
                      </a>

                      <button
                        onClick={() => handleDelete(enquiry._id)}
                        disabled={deletingId === enquiry._id}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md text-sm font-medium"
                      >
                        {deletingId === enquiry._id ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Deleting...
                          </>
                        ) : (
                          <>
                            <FiTrash2 className="h-4 w-4" />
                            Delete
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-600">
                    Showing <span className="font-semibold text-gray-900">{(page - 1) * limit + 1}-{Math.min(page * limit, total)}</span> of{" "}
                    <span className="font-semibold text-gray-900">{total}</span> enquiries
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                    >
                      Previous
                    </button>
                    
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (page <= 3) {
                          pageNum = i + 1;
                        } else if (page >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = page - 2 + i;
                        }
                        
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setPage(pageNum)}
                            className={`w-10 h-10 rounded-lg font-medium transition-all ${
                              page === pageNum
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>
                    
                    <button
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      disabled={page >= totalPages}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}