"use client";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { MoreVertical, Trash2, Pencil } from "lucide-react";

interface Props {
  productId: string;
   onEdit?: () => void; // callback for edit
   onSuccess?: () => void;   // callback after delete
}

const EditDeleteActions = ({ productId, onEdit, onSuccess }:Props ) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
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
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`, {
        method: "DELETE",
      });
      if (onSuccess) {
        onSuccess(); // parent ko notify karo → product list reload
      } else {
        router.push("/"); // fallback agar callback na ho
      }
      router.push("/"); // delete ke baad home page redirect
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

 const handleEdit = () => {
    if (onEdit) onEdit(); // trigger parent callback
    
  };

   
  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      {/* Three Dot Button */}
      <button
        onClick={() => console.log(setOpen(!open))}
        className="p-2 rounded-full hover:bg-gray-200 transition"
      >
        <MoreVertical className="w-6 h-6 text-gray-700" />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow-lg z-50">
          <button
            onClick={handleEdit}
            className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-100 cursor-pointer flex gap-2"
          >
            < Pencil /> Edit
          </button>
          <button
            onClick={handleDelete}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer flex gap-2"
          >
           <Trash2 size={16} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
export default EditDeleteActions