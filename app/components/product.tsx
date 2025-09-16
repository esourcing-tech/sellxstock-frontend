// types/product.ts
export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  description?: string;
  price?: number;
  imageUrl?: string;
  quantity?: number;
  quantityUnit?: string;
  city?: string;
  address?: string;
  imageKey?: string;
}
