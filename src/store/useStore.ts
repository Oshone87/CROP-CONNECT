import { create } from 'zustand';
import { User, CropListing, Message, ScanResult } from '@/types';
import { MOCK_USERS, MOCK_LISTINGS, MOCK_MESSAGES, MOCK_SCAN_RESULTS, MOCK_ORDERS } from '@/lib/mock-data';

interface AppState {
  currentUser: User | null;
  listings: CropListing[];
  messages: Message[];
  scanResults: ScanResult[];
  cart: import('@/types').CartItem[];
  orders: import('@/types').Order[];
  
  // Actions
  login: (email: string, password: string, role: 'farmer' | 'buyer') => boolean;
  logout: () => void;
  addListing: (listing: CropListing) => void;
  updateListing: (id: string, updates: Partial<CropListing>) => void;
  addScanResult: (result: ScanResult) => void;
  sendMessage: (message: Message) => void;
  addToCart: (item: CropListing, quantity: number) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  addOrder: (order: import('@/types').Order) => void;
}

export const useStore = create<AppState>((set) => ({
  currentUser: null, // Start logged out
  listings: MOCK_LISTINGS,
  messages: MOCK_MESSAGES,
  scanResults: MOCK_SCAN_RESULTS,
  cart: [],
  orders: MOCK_ORDERS,

  login: (email, password, role) => {
    // Validate credentials
    const user = MOCK_USERS.find(u => 
      u.email === email && 
      u.password === password && 
      u.role === role
    );
    
    if (user) {
      set({ currentUser: user });
      return true;
    }
    return false;
  },

  logout: () => set({ currentUser: null }),

  addListing: (listing) => set((state) => ({ 
    listings: [listing, ...state.listings] 
  })),

  updateListing: (id, updates) => set((state) => ({
    listings: state.listings.map(l => l.id === id ? { ...l, ...updates } : l)
  })),

  addScanResult: (result) => set((state) => ({
    scanResults: [result, ...state.scanResults]
  })),

  sendMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),

  addToCart: (item, quantity) => set((state) => {
    const existingItem = state.cart.find(i => i.id === item.id);
    if (existingItem) {
      return {
        cart: state.cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i)
      };
    }
    return { cart: [...state.cart, { ...item, quantity }] };
  }),

  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter(i => i.id !== id)
  })),

  updateCartQuantity: (id, quantity) => set((state) => ({
    cart: state.cart.map(i => i.id === id ? { ...i, quantity } : i)
  })),

  clearCart: () => set({ cart: [] }),

  addOrder: (order) => set((state) => ({
    orders: [order, ...state.orders]
  })),
}));
