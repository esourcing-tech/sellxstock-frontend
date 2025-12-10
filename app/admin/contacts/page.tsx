"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaEnvelope,
  FaPhone,
  FaUser,
  FaCalendarAlt,
  FaTrash,
  FaEye,
  FaDownload,
  FaFilter,
  FaSearch,
  FaCheckCircle,
  FaTimesCircle,
  FaSort,
  FaFileExport,
  FaChartBar,
} from "react-icons/fa";

interface ContactType {
  _id: string;
  name: string;
  email: string;
  number: string;
  message: string;
  createdAt: string;
  status?: "new" | "read" | "responded";
}

export default function ContactList() {
  const [contacts, setContacts] = useState<ContactType[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<ContactType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"date" | "name">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/contact");
      const contactsWithStatus = res.data.map((contact: ContactType) => ({
        ...contact,
        status: "new", // Default status, you might want to update this based on your backend
      }));
      setContacts(contactsWithStatus);
      setFilteredContacts(contactsWithStatus);
    } catch (error) {
      console.error("Error fetching contacts", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Filter and sort contacts
  useEffect(() => {
    let result = [...contacts];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(term) ||
          c.email.toLowerCase().includes(term) ||
          c.number.includes(term) ||
          c.message.toLowerCase().includes(term)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((c) => c.status === statusFilter);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "date") {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      } else {
        return sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
    });

    setFilteredContacts(result);
  }, [contacts, searchTerm, statusFilter, sortBy, sortOrder]);

  const handleSelectContact = (id: string) => {
    if (selectedContacts.includes(id)) {
      setSelectedContacts(selectedContacts.filter((contactId) => contactId !== id));
    } else {
      setSelectedContacts([...selectedContacts, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectedContacts.length === filteredContacts.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(filteredContacts.map((c) => c._id));
    }
  };

  const handleDeleteContact = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await axios.delete(`http://localhost:5000/api/contact/${id}`);
        setContacts(contacts.filter((c) => c._id !== id));
        setSelectedContacts(selectedContacts.filter((contactId) => contactId !== id));
      } catch (error) {
        console.error("Error deleting contact", error);
      }
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedContacts.length === 0) return;
    if (window.confirm(`Delete ${selectedContacts.length} selected contacts?`)) {
      try {
        await Promise.all(
          selectedContacts.map((id) =>
            axios.delete(`http://localhost:5000/api/contact/${id}`)
          )
        );
        setContacts(contacts.filter((c) => !selectedContacts.includes(c._id)));
        setSelectedContacts([]);
      } catch (error) {
        console.error("Error deleting contacts", error);
      }
    }
  };

  const handleExportCSV = () => {
    const headers = ["Name", "Email", "Phone", "Message", "Date", "Status"];
    const csvData = filteredContacts.map((c) => [
      c.name,
      c.email,
      c.number,
      c.message.replace(/,/g, ";"),
      new Date(c.createdAt).toLocaleDateString(),
      c.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...csvData.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contacts_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return (
          <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
            <FaEye className="w-3 h-3" /> New
          </span>
        );
      case "read":
        return (
          <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
            <FaCheckCircle className="w-3 h-3" /> Read
          </span>
        );
      case "responded":
        return (
          <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded-full">
            <FaEnvelope className="w-3 h-3" /> Responded
          </span>
        );
      default:
        return null;
    }
  };

  // Dashboard Stats
  const stats = {
    total: contacts.length,
    new: contacts.filter((c) => c.status === "new").length,
    read: contacts.filter((c) => c.status === "read").length,
    responded: contacts.filter((c) => c.status === "responded").length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading contacts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Contact Management
          </h1>
          <p className="text-gray-600">
            Manage and track all contact enquiries from your website
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Contacts</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <FaUser className="text-2xl text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">New Enquiries</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.new}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <FaEnvelope className="text-2xl text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Read</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.read}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <FaEye className="text-2xl text-amber-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Responded</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stats.responded}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <FaCheckCircle className="text-2xl text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 mb-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search contacts by name, email, phone..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex gap-2">
                <select
                  className="border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="responded">Responded</option>
                </select>

                <button
                  onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                  className="flex items-center gap-2 border border-gray-300 rounded-xl px-4 py-2.5 hover:bg-gray-50 transition-colors text-gray-700"
                >
                  <FaSort />
                  {sortOrder === "asc" ? "A-Z" : "Z-A"}
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl font-medium transition-colors"
              >
                <FaFileExport /> Export CSV
              </button>
              {selectedContacts.length > 0 && (
                <button
                  onClick={handleDeleteSelected}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl font-medium transition-colors"
                >
                  <FaTrash /> Delete Selected ({selectedContacts.length})
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Contacts Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="w-12 p-4">
                    <input
                      type="checkbox"
                      checked={
                        filteredContacts.length > 0 &&
                        selectedContacts.length === filteredContacts.length
                      }
                      onChange={handleSelectAll}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    <button
                      onClick={() => setSortBy("name")}
                      className="flex items-center gap-2 hover:text-blue-600"
                    >
                      Contact <FaSort />
                    </button>
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Contact Info
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Message
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    <button
                      onClick={() => setSortBy("date")}
                      className="flex items-center gap-2 hover:text-blue-600"
                    >
                      Date <FaSort />
                    </button>
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredContacts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">
                      No contacts found. {searchTerm && "Try a different search term."}
                    </td>
                  </tr>
                ) : (
                  filteredContacts.map((contact) => (
                    <tr
                      key={contact._id}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={selectedContacts.includes(contact._id)}
                          onChange={() => handleSelectContact(contact._id)}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <FaUser className="text-blue-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {contact.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              ID: {contact._id.slice(-6)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <FaEnvelope className="text-gray-400 w-4 h-4" />
                            <a
                              href={`mailto:${contact.email}`}
                              className="text-blue-600 hover:text-blue-800 hover:underline"
                            >
                              {contact.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <FaPhone className="text-gray-400 w-4 h-4" />
                            <a
                              href={`tel:${contact.number}`}
                              className="text-gray-700 hover:text-blue-600"
                            >
                              {contact.number}
                            </a>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="max-w-xs">
                          <p className="text-gray-700 line-clamp-2">
                            {contact.message}
                          </p>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <FaCalendarAlt className="text-gray-400" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {new Date(contact.createdAt).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-gray-500">
                              {new Date(contact.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        {getStatusBadge(contact.status || "new")}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <FaEye />
                          </button>
                          <button
                            onClick={() => handleDeleteContact(contact._id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredContacts.length}</span>{" "}
              of <span className="font-semibold">{contacts.length}</span> contacts
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={fetchContacts}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>
            Contact data is automatically synced. Last updated:{" "}
            {new Date().toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
}