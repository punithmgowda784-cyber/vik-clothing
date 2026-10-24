export type ProductCategory =
  | 'All'
  | 'Oversized Tees'
  | 'Heavyweight Hoodies'
  | 'Sweatshirts'
  | 'Cargo & Bottoms'
  | 'Accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  category: 'Oversized Tees' | 'Heavyweight Hoodies' | 'Sweatshirts' | 'Cargo & Bottoms' | 'Accessories';
  price: number;
  originalPrice: number;
  discountPercent: number;
  description: string;
  fabricDetails: string;
  fit: string;
  sizes: ('S' | 'M' | 'L' | 'XL' | 'XXL')[];
  colors: ProductColor[];
  images: string[];
  stock: number;
  badge?: string; // e.g. "NEW DROP", "BESTSELLER", "260 GSM", "LIMITED 100 PCS"
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  isNewDrop?: boolean;
  isBestSeller?: boolean;
  createdAt: string;
}

export interface CartItem {
  id: string; // unique item instance id
  productId: string;
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface OrderAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface Order {
  id: string; // e.g. VIK-89214
  customer: OrderAddress;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: 'razorpay' | 'cod';
  paymentStatus: 'paid' | 'pending_cod';
  orderStatus: 'placed' | 'processing' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  trackingNumber: string;
  courierPartner: string;
  placedAt: string;
  estimatedDelivery: string;
}

export interface CustomerInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'resolved';
}
