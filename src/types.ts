export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: string;
  category: 'Fashion' | 'Tech' | 'Home' | 'Kids';
  description: string;
  specs?: Record<string, string>;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
  avatar: string;
  balance: number;
  bonuses: number;
}

export interface Order {
  id: string;
  date: string;
  items: {
    productName: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  total: number;
  status: 'In Transit' | 'Delivered' | 'Cancelled' | 'Processing';
}

export type TabType = 'Home' | 'Catalog' | 'Cart' | 'Profile';
