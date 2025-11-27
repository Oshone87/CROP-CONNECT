export type UserRole = 'farmer' | 'buyer';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  location?: string;
  bio?: string;
}

export interface CropListing {
  id: string;
  farmerId: string;
  title: string;
  description: string;
  pricePerUnit: number;
  unit: string; // kg, ton, box
  quantityAvailable: number;
  category: string; // Vegetables, Fruits, Grains
  imageUrl: string;
  location: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface ScanResult {
  id: string;
  imageUrl: string;
  diseaseName: string;
  confidence: number;
  description: string;
  treatments: string[];
  date: string;
}

export interface CartItem extends CropListing {
  quantity: number;
}

export interface Order {
  id: string;
  buyerId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
}
