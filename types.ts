export type Role = 'user' | 'admin' | 'superadmin';

export interface User {
  mobile: string; // Primary Key
  firstName: string;
  lastName: string;
  city: string;
  province: string;
  role: Role;
  profileImage?: string; // Base64
  storeName?: string; // For Admins
  createdAt: string;
  // Financial Details
  nationalCode?: string;
  cardNumber?: string;
  walletBalance?: number; // Store earnings (in Rials or Tomans)
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string; // Base64
  addedBy: string; // Admin Mobile
  createdAt: string;
}

export interface TryOnSession {
  id: string;
  userMobile: string;
  productId: string;
  userImageUsed: string;
  resultImage: string;
  timestamp: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Transaction {
  id: string;
  sellerId: string;
  buyerId: string;
  productId: string;
  productName: string;
  amount: number; // Total paid
  adminShare: number; // 90%
  platformShare: number; // 10%
  date: string;
  status: 'success' | 'failed';
}

export interface AppState {
  users: User[];
  products: Product[];
  sessions: TryOnSession[];
  currentUser: User | null;
}