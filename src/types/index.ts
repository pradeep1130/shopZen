export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  badge: string;
  description: string;
  stock: number;
}

export interface CartItem extends Product {
  qty: number;
}

export interface User {
  name: string;
  email: string;
  password?: string;
  role: "user" | "admin";
}

export interface Order {
  id: string;
  date: string;
  items: number;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  products: string[];
  address?: string;
}
