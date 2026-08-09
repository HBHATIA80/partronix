import { UserType, UserStatus, Role, OrderStatus, PaymentMethod, PaymentStatus, ProductStatus } from "@prisma/client";

export type { UserType, UserStatus, Role, OrderStatus, PaymentMethod, PaymentStatus, ProductStatus };

export interface User {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  userType: UserType;
  shopName?: string | null;
  gstNumber?: string | null;
  status: UserStatus;
  role: Role;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  description?: string | null;
  subCategories?: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string | null;
}

export interface Model {
  id: string;
  name: string;
  slug: string;
  brandId: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  images: string[];
  categoryId: string;
  category: Category;
  subCategoryId?: string | null;
  subCategory?: SubCategory | null;
  brandId: string;
  brand: Brand;
  modelId?: string | null;
  model?: Model | null;
  compatibleModels: string[];
  retailPrice: number | string;
  wholesalePrice: number | string;
  stock: number;
  status: ProductStatus;
  featured: boolean;
  createdAt: Date;
}

export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user: User;
  items: OrderItem[];
  totalAmount: number | string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentVerifiedBy?: string | null;
  paymentVerifiedAt?: Date | null;
  rejectionReason?: string | null;
  address: string;
  city: string;
  state: string;
  pincode: string;
  trackingNumber?: string | null;
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number | string;
}

export interface PaymentSettings {
  id: string;
  upiQrImage?: string | null;
  whatsappNumber?: string | null;
  upiId?: string | null;
}

export interface HomepageData {
  id: string;
  heroImages: string[];
  heroProducts: string[];
  promoText?: string | null;
  promoSubtext?: string | null;
  featuredCategories: string[];
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
  pendingApprovals: number;
  pendingPayments: number;
  totalProducts: number;
  recentOrders: Order[];
  salesData: { date: string; amount: number }[];
}
