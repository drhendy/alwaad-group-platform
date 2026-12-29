// الأدوار والصلاحيات — مصدر واحد للحقيقة للواجهة والسيرفر.
// الإنفاذ الفعلي في قاعدة البيانات (RLS + triggers) في supabase/migration_roles_permissions.sql
export type Role = "admin" | "sales_manager" | "delegate" | "customer";
export type PermissionKey =
  | "create_product" | "edit_product" | "edit_price" | "delete_product" | "publish_product"
  | "upload_images" | "record_sale" | "view_sales" | "export_reports" | "view_cost" | "manage_orders" | "manage_users";
export type Permissions = Record<PermissionKey, boolean>;

export const PERMISSION_LABELS: Record<PermissionKey, string> = {
  create_product: "رفع إعلان / منتج جديد",
  edit_product: "تعديل بيانات منتج",
  edit_price: "تعديل السعر",
  delete_product: "حذف منتج",
  publish_product: "نشر / إخفاء منتج",
  upload_images: "تحميل / رفع صور",
  record_sale: "تسجيل بيعة",
  view_sales: "عرض المبيعات",
  export_reports: "استخراج تقارير (CSV)",
  view_cost: "رؤية وتعديل التكلفة الداخلية",
  manage_orders: "إدارة طلبات العملاء والتواصل معهم",
  manage_users: "إدارة المستخدمين والصلاحيات (أدمن فقط)",
};
export const PERMISSION_KEYS = Object.keys(PERMISSION_LABELS) as PermissionKey[];

export const ROLE_LABELS: Record<Role, string> = {
  admin: "أدمن (صاحب المنصة)",
  sales_manager: "مدير مبيعات",
  delegate: "مندوب",
  customer: "مستخدم عادي / عميل",
};

const none = (): Permissions => Object.fromEntries(PERMISSION_KEYS.map((k) => [k, false])) as Permissions;
export function defaultPermissions(role: Role): Permissions {
  const p = none();
  if (role === "admin") { PERMISSION_KEYS.forEach((k) => (p[k] = true)); return p; }
  if (role === "sales_manager") {
    ["create_product","edit_product","edit_price","delete_product","publish_product","upload_images","record_sale","view_sales","export_reports","view_cost","manage_orders"]
      .forEach((k) => (p[k as PermissionKey] = true));
    return p;
  }
  if (role === "delegate") {
    ["create_product","upload_images","record_sale"].forEach((k) => (p[k as PermissionKey] = true));
    return p;
  }
  return p;
}
export function normalizePermissions(raw: unknown, role: Role): Permissions {
  if (role === "admin") return defaultPermissions("admin");
  const p = none();
  if (raw && typeof raw === "object") {
    for (const k of PERMISSION_KEYS) p[k] = Boolean((raw as Record<string, unknown>)[k]);
  }
  p.manage_users = false; // لا تُمنح لغير الأدمن أبدًا
  if (role === "customer") return none();
  return p;
}
export type Profile = {
  user_id: string; email: string; role: Role; status: "active" | "suspended";
  permissions: Permissions; created_at: string; updated_at?: string;
};
export type Access = {
  email: string; role: Role; status: "active" | "suspended";
  isAdmin: boolean; permissions: Permissions;
};
export const hasPerm = (a: Access | null, k: PermissionKey) => Boolean(a && (a.isAdmin || a.permissions[k]));
export const isStaff = (a: Access | null) =>
  Boolean(a && a.status === "active" && (a.isAdmin || (a.role !== "customer" && PERMISSION_KEYS.some((k) => a.permissions[k]))));
