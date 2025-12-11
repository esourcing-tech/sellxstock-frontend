"use client";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import {
  FiTrash2,
  FiExternalLink,
  FiSearch,
  FiMail,
  FiPhone,
  FiUser,
  FiCalendar,
  FiMessageSquare,
  FiPackage,
  FiTag,
  FiFileText,
} from "react-icons/fi";

interface IEnquiry {
  _id: string;
  enquiryType: "buyer" | "seller";
  productId: string;
  slug: string;
  name: string;
  email: string;
  phone: string;
  message?: string;

  scrapCategory?: string;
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

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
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
      }
    } catch (err) {
      toast.error("Failed to fetch enquiries!");
    } finally {
      setLoading(false);
    }
  }, [page, search, limit]);

  // Delete enquiry
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this enquiry?")) return;

    setDeletingId(id);
    try {
      const res = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/enquiries/${id}`);

      if (res.data.ok) {
        toast.success("Deleted successfully");
        fetchEnquiries();
      }
    } catch (err) {
      toast.error("Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const totalPages = Math.ceil(total / limit);

  const truncateText = (text: string, maxLength: number) =>
    text.length <= maxLength ? text : text.substring(0, maxLength) + "...";

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">📩 User Enquiries</h1>
            <p className="text-gray-600">All Buyer & Seller enquiries</p>
          </div>

          <div className="mt-4 md:mt-0 bg-white px-4 py-2 rounded-lg shadow-sm border text-sm text-gray-700">
            Total: <span className="font-semibold">{total}</span>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl p-5 shadow border mb-8">
          <div className="relative max-w-md">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search name, email, phone, message..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border rounded-lg bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-gray-800"
            />
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20 text-gray-500">Loading enquiries...</div>
        )}

        {/* No enquiries */}
        {!loading && enquiries.length === 0 && (
          <div className="text-center py-20 bg-white shadow rounded-xl text-gray-600">
            📭 No enquiries found
          </div>
        )}

        {/* Enquiries Grid */}
        {!loading && enquiries.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {enquiries.map((enq) => (
                <div
                  key={enq._id}
                  className="bg-white border rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
                >
                  {/* Header */}
                  <div className="px-6 py-4 bg-gray-100 border-b flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <FiUser className="text-blue-600" />
                      <div>
                        <h3 className="font-semibold text-gray-900">{enq.name}</h3>
                        <p className="text-xs text-gray-600">
                          <FiCalendar className="inline mr-1" />
                          {formatDate(enq.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Enquiry Type Badge */}
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-medium ${
                        enq.enquiryType === "buyer"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {enq.enquiryType === "buyer" ? "Buyer" : "Seller"}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    {/* Contact */}
                    <div className="space-y-2">
                      <p className="flex items-center text-gray-700">
                        <FiMail className="mr-2 text-blue-500" />
                        {enq.email}
                      </p>
                      <p className="flex items-center text-gray-700">
                        <FiPhone className="mr-2 text-green-500" />
                        {enq.phone}
                      </p>
                      <p className="flex items-center text-gray-700">
                        <FiPackage className="mr-2 text-purple-500" />
                        {enq.slug}
                      </p>
                    </div>

                    {/* Buyer Message */}
                    {enq.message && (
                      <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-400">
                        <p className="flex items-center mb-1 text-gray-700 font-medium text-sm">
                          <FiMessageSquare className="mr-2 text-blue-600" />
                          Message:
                        </p>
                        <p className="text-gray-700 text-sm">
                          {truncateText(enq.message, 150)}
                        </p>
                      </div>
                    )}

                    {/* Seller Extra Fields */}
                    {enq.enquiryType === "seller" && (
                      <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500 space-y-3">
                        <p className="flex items-center text-gray-700">
                          <FiTag className="mr-2 text-yellow-600" />
                          <span className="font-medium">Scrap Category:</span>
                          <span className="ml-2">{enq.scrapCategory}</span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="px-6 py-4 bg-gray-50 border-t flex gap-3">
                    <a
                      href={`/products/${enq.slug}`}
                      target="_blank"
                      className="flex-1 bg-blue-600 text-white text-sm py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700"
                    >
                      <FiExternalLink />
                      View Product
                    </a>

                    <button
                      onClick={() => handleDelete(enq._id)}
                      disabled={deletingId === enq._id}
                      className="bg-red-600 text-white text-sm py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-red-700 disabled:bg-red-400 cursor-pointer"
                    >
                      {deletingId === enq._id ? "Deleting..." : <><FiTrash2 /> Delete</>}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-3 mt-6">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 text-gray-800 cursor-pointer"
                >
                  Previous
                </button>

                <span className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                  Page {page} of {totalPages}
                </span>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 text-gray-800 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
