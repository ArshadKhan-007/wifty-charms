// ─── Product ───────────────────────────────────────────────────────
export interface ProductVariant {
  color: string;
  colorHex: string;
  images: string[];
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  variants: ProductVariant[];
  isTrending: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  badge?: string;
  shippingDays: number;
  replacementDays: number;
}

// ─── Category ──────────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  gradient: string;
  productCount: number;
}

// ─── Cart ──────────────────────────────────────────────────────────
export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant: ProductVariant;
}

// ─── Coupon ────────────────────────────────────────────────────────
export type CouponType = 'percentage' | 'flat';

export interface Coupon {
  id: string;
  code: string;
  type: CouponType;
  value: number;
  minOrder: number;
  maxDiscount?: number;
  expiresAt: string;
  applicableCategories?: string[];
  description: string;
}

// ─── Order ─────────────────────────────────────────────────────────
export type OrderStatus = 'placed' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  product: Product;
  quantity: number;
  variant: ProductVariant;
  price: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  discount: number;
  couponApplied?: string;
  status: OrderStatus;
  placedAt: string;
  deliveryAddress: Address;
  paymentMethod: string;
  trackingId?: string;
}

// ─── Address ───────────────────────────────────────────────────────
export interface Address {
  id: string;
  label: string;
  name: string;
  mobile: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

// ─── User ──────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  avatar?: string;
  joinedAt: string;
  addresses: Address[];
}

// ─── Testimonial ───────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  product: string;
  date: string;
}

// ─── Review ────────────────────────────────────────────────────────
export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

// ─── Theme ─────────────────────────────────────────────────────────
export type Theme = 'light' | 'dark';

// ─── Auth ──────────────────────────────────────────────────────────
export type AuthMode = 'login' | 'signup';
export type LoginMethod = 'email' | 'mobile' | 'otp';
