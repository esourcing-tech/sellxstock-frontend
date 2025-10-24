export interface Product {
  id: string;
  slug: string; // ✅ Slug field add करें
  companyName: string;
  name: string;
  category: string;
  subCategory: string;
  specification?: string;
  description?: string;
  quantity: number;
  quantityUnit: string;
  price: number;
  city?: string;
  address?: string;
  imageUrl: string;
  imageKey: string;
  created_At: string;
  updated_At: string;
  deleted_At?: string;
}