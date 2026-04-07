export type DbCategory = {
  id: number;
  name: string;
  created_at: string;
};

export type DbProduct = {
  id: number;
  name: string;
  slug: string;
  description: string;
  category_id: number | null;
  supplier_price: number;
  profit: number;
  price: number;
  old_price?: number | null;
  image_url?: string | null;
  image_path?: string | null;
  image_type: "shirt" | "footprints" | "watch" | "headphones";
  sizes: string[];
  colors: string[];
  is_active: boolean;
  created_by?: string | null;
  created_at: string;
  categories?: {
    id: number;
    name: string;
  } | null;
};