import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { PRODUCTS } from '../data/products';
import type { CartItem, DemoUser, OrderRecord, Product } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  user: DemoUser | null;
  orders: OrderRecord[];
  toast: string | null;
  showToast: (msg: string) => void;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  loginDemoUser: (name: string, email: string) => void;
  logoutDemoUser: () => void;
  placeDemoOrder: (customer: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    country: string;
  }) => Promise<OrderRecord>;
  cartCount: number;
  cartTotal: number;
  apiBase: string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('voltex_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('voltex_wishlist');
      return saved ? JSON.parse(saved) : ['vx-01', 'vx-03'];
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const saved = localStorage.getItem('voltex_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('voltex_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {
        // Static GitHub Pages fallback uses built-in PRODUCTS automatically
      });
  }, []);

  useEffect(() => {
    localStorage.setItem('voltex_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('voltex_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) localStorage.setItem('voltex_user', JSON.stringify(user));
    else localStorage.removeItem('voltex_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('voltex_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === id ? { ...i, quantity: qty } : i))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const loginDemoUser = (name: string, email: string) => {
    setUser({ name, email });
    showToast(`Welcome, ${name}`);
  };

  const logoutDemoUser = () => {
    setUser(null);
    showToast('Signed out');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const placeDemoOrder = async (customer: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    country: string;
  }) => {
    let orderNumber = 'VX-' + Math.floor(100000 + Math.random() * 900000);
    let status = 'Demo Order Recorded (No Real Charge)';

    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items: cart.map((c) => ({
            productId: c.product.id,
            name: c.product.name,
            price: c.product.price,
            quantity: c.quantity,
          })),
          total: cartTotal,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        orderNumber = data.orderNumber || orderNumber;
        status = data.status || status;
      }
    } catch {
      // Offline / static fallback
    }

    const record: OrderRecord = {
      orderNumber,
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: cartTotal,
      status,
    };

    setOrders((prev) => [record, ...prev]);
    clearCart();
    return record;
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        cartOpen,
        setCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        searchQuery,
        setSearchQuery,
        user,
        orders,
        toast,
        showToast,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        toggleWishlist,
        loginDemoUser,
        logoutDemoUser,
        placeDemoOrder,
        cartCount,
        cartTotal,
        apiBase: API_BASE,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}