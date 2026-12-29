export type Product = {
  id: string; name: string; brand: string; category: string; description: string;
  price: number; compare_at_price: number | null; cost: number; stock: number;
  image_url: string | null; source_url: string | null; is_published: boolean; is_featured: boolean;
  sales_count: number; created_at: string;
};
export type Sale = {
  id: string; product_id: string | null; product_name: string; quantity: number;
  unit_price: number; unit_cost: number; total: number; profit: number;
  sold_at: string; notes: string | null; created_at: string;
};
export type { Role, PermissionKey, Permissions, Profile, Access } from "./permissions";
export type { Order, OrderItem, OrderStatus } from "./orders";
