export const CATEGORIES = ['Offre de stock', 'Liquidation', 'Promotion', 'Outlet'] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Product {
  id: string;
  name: string;
  image_url: string | null;
  quantity_m2: number;
  size: string;
  category: Category;
  is_sold: boolean;
  description: string | null;
  reference_code: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductInput {
  name: string;
  image_url?: string | null;
  quantity_m2: number;
  size: string;
  category: Category;
  is_sold: boolean;
  description?: string | null;
  reference_code?: string | null;
}
