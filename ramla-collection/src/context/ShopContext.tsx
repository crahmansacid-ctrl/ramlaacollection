import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  sizes: number[];
  colors: string[];
  stock: number;
  category: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  selectedSize: number;
  selectedColor: string;
}

export interface User {
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  customerEmail: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  items: CartItem[];
}

export interface PaymentDetails {
  cardNumber: string;
  cardName: string;
  instructions: string;
}

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];
  adminPaymentDetails: PaymentDetails;
  addToCart: (product: Product, size: number, color: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  cartTotal: number;
  login: (email: string) => void;
  logout: () => void;
  placeOrder: (details: any) => Promise<boolean>;
  updateProductStock: (id: string, newStock: number) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateAdminPaymentDetails: (details: PaymentDetails) => void;
}

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Ramla Velocity',
    price: 4500,
    description: 'Lightweight running sneakers for everyday athletic performance.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: ['Red', 'Black', 'White'],
    stock: 25,
    category: 'Running',
    featured: true,
  },
  {
    id: '2',
    name: 'Ramla Streetwear X',
    price: 6200,
    description: 'Urban style meets comfort in these premium casual sneakers.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80',
    sizes: [38, 39, 40, 41, 42],
    colors: ['Multi', 'Yellow', 'Black'],
    stock: 12,
    category: 'Casual',
    featured: true,
  },
  {
    id: '3',
    name: 'Ramla Cloud Runner',
    price: 5800,
    description: 'Extra cushioning for long-distance comfort.',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: ['Blue', 'Grey'],
    stock: 8,
    category: 'Running',
  },
  {
    id: '4',
    name: 'Ramla High-Top Classic',
    price: 7500,
    description: 'Classic high-top silhouette with modern materials.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
    sizes: [39, 40, 41, 42],
    colors: ['White', 'Black'],
    stock: 0,
    category: 'High-Top',
    featured: true,
  },
  {
    id: '5',
    name: 'Ramla Eco Walker',
    price: 4000,
    description: 'Sustainable materials configured into a comfortable everyday walking shoe.',
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80',
    sizes: [37, 38, 39, 40, 41, 42],
    colors: ['Green', 'Brown'],
    stock: 15,
    category: 'Eco-Friendly',
  }
];

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [adminPaymentDetails, setAdminPaymentDetails] = useState<PaymentDetails>({
    cardNumber: "1234 5678 9012 3456",
    cardName: "Ramla Collection",
    instructions: "Please send the payment to the MasterCard above and use your Order ID as the reference."
  });

  const addToCart = (product: Product, size: number, color: string, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => item.cartItemId === existing.cartItemId ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, cartItemId: Math.random().toString(36).substr(2, 9), selectedSize: size, selectedColor: color, quantity }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) => prev.map(item => {
      if (item.cartItemId === cartItemId) {
        const newQ = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQ };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const login = (email: string) => {
    setUser({
      email,
      name: email.split('@')[0],
      isAdmin: email.toLowerCase() === 'crahmansacid@gmail.com'
    });
  };

  const logout = () => setUser(null);

  const placeOrder = async (details: any) => {
    if (cart.length === 0) return false;
    
    // Simulate sending an email and tracking in backend/Sheet
    console.log("Mocking Google Sheet sync & Email notification to Admin", details);
    console.log("Order Data Sent: ", {
      customer: details,
      cartFiles: cart,
      totalAmount: cartTotal
    });

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toISOString(),
      customerName: `${details.firstName} ${details.lastName}`,
      customerEmail: details.email,
      total: cartTotal,
      status: 'Pending',
      items: [...cart]
    };

    setOrders((prev) => [...prev, newOrder]);
    
    // Decrease stock
    cart.forEach(cartItem => {
      setProducts(prevProducts => prevProducts.map(p => {
        if(p.id === cartItem.id) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      }));
    });

    setCart([]);
    return true;
  };

  const updateProductStock = (id: string, newStock: number) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: newStock } : p));
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Math.random().toString(36).substr(2, 9),
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateAdminPaymentDetails = (details: PaymentDetails) => {
    setAdminPaymentDetails(details);
  };

  return (
    <ShopContext.Provider value={{ products, cart, user, orders, adminPaymentDetails, addToCart, removeFromCart, updateQuantity, cartTotal, login, logout, placeOrder, updateProductStock, updateProduct, addProduct, updateAdminPaymentDetails }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used within ShopProvider");
  return context;
};
