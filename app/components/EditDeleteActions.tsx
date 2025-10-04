"use client";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { MoreVertical, Trash2, Pencil } from "lucide-react";
import axios from "axios";

interface Props {
  productId: string;
  onEdit?: () => void;
  onSuccess?: () => void;
}

const EditDeleteActions = ({ productId, onEdit, onSuccess }: Props) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`
      );

      if (res.status !== 200) throw new Error("Failed to delete product");

      if (onSuccess) {
        onSuccess(); // parent list ko refresh karne do
      } else {
        router.push("/"); // fallback
      }
    } catch (err) {
      console.error("Delete failed", err);
      alert("Delete failed");
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit();
    } else {
      router.push(`/admin?edit=${productId}`);
    }
  };

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)} // ✅ fix
        className="p-2 rounded-full hover:bg-gray-200 transition"
      >
        <MoreVertical className="w-6 h-6 text-gray-700" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow-lg z-50">
          <button
            onClick={handleEdit}
            className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-100 flex gap-2"
          >
            <Pencil size={16} /> Edit
          </button>
          <button
            onClick={handleDelete}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex gap-2"
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default EditDeleteActions;
