import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, CustomerInquiry, ProductCategory } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed' | 'shipping';
  value: number; // percentage or fixed amount
  minOrderValue: number;
  description: string;
}

const AVAILABLE_PROMOS: Record<string, PromoCode> = {
  VIKFIRST15: {
    code: 'VIKFIRST15',
    discountType: 'percentage',
    value: 15,
    minOrderValue: 999,
    description: '15% OFF your first streetwear order',
  },
  LEGACY20: {
    code: 'LEGACY20',
    discountType: 'percentage',
    value: 20,
    minOrderValue: 2499,
    description: '20% OFF on orders above ₹2,499',
  },
  VEDANTH10: {
    code: 'VEDANTH10',
    discountType: 'percentage',
    value: 10,
    minOrderValue: 0,
    description: '10% Founders Special Discount',
  },
  FREESHIP: {
    code: 'FREESHIP',
    discountType: 'shipping',
    value: 100, // 100% off shipping
    minOrderValue: 0,
    description: 'Free Express Delivery across India',
  },
};

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
}

interface StoreContextType {
  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  resetProductsToDefault: () => void;
  
  // Filtering & Search
  activeCategory: ProductCategory;
  setActiveCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedSizeFilter: string | null;
  setSelectedSizeFilter: (size: string | null) => void;
  sortBy: 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating';
  setSortBy: (sort: 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating') => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (itemId: string, newQty: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  shippingFee: number;
  discountAmount: number;
  cartTotal: number;
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'placedAt' | 'trackingNumber' | 'courierPartner' | 'estimatedDelivery'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['orderStatus']) => void;
  findOrderById: (orderId: string) => Order | undefined;

  // Customer Inquiries
  inquiries: CustomerInquiry[];
  submitInquiry: (inquiry: Omit<CustomerInquiry, 'id' | 'createdAt' | 'status'>) => void;
  updateInquiryStatus: (inquiryId: string, status: CustomerInquiry['status']) => void;

  // UI Modals & Navigation
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isOrderTrackingOpen: boolean;
  setIsOrderTrackingOpen: (open: boolean) => void;
  isSizeChartOpen: boolean;
  setIsSizeChartOpen: (open: boolean) => void;
  isPoliciesOpen: string | null;
  setIsPoliciesOpen: (policy: string | null) => void;
  isDeploymentGuideOpen: boolean;
  setIsDeploymentGuideOpen: (open: boolean) => void;
  lastPlacedOrder: Order | null;
  setLastPlacedOrder: (order: Order | null) => void;

  // Toast
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'vik_clothing_products_v2',
  CART: 'vik_clothing_cart_v2',
  WISHLIST: 'vik_clothing_wishlist_v2',
  ORDERS: 'vik_clothing_orders_v2',
  INQUIRIES: 'vik_clothing_inquiries_v2',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load products from localStorage or default
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback
    }
    return INITIAL_PRODUCTS;
  });

  // Filter & Search states
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-low' | 'price-high' | 'rating'>('featured');

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CART);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    // Initial sample order for demonstration
    return [
      {
        id: 'VIK-89240',
        customer: {
          fullName: 'Arjun Verma',
          email: 'arjun.v@example.com',
          phone: '+91 98765 43210',
          street: '42, Indiranagar 100ft Road',
          apartment: 'Suite 3B',
          city: 'Bengaluru',
          state: 'Karnataka',
          pinCode: '560038',
        },
        items: [
          {
            id: 'init-cart-item-1',
            productId: 'vik-prod-01',
            product: INITIAL_PRODUCTS[0],
            selectedSize: 'L',
            selectedColor: 'Acid Charcoal',
            quantity: 1,
          },
        ],
        subtotal: 1499,
        discount: 225, // with VIKFIRST15
        shippingFee: 0,
        total: 1274,
        paymentMethod: 'razorpay',
        paymentStatus: 'paid',
        orderStatus: 'shipped',
        trackingNumber: 'DL-AIR-892401',
        courierPartner: 'Delhivery Air Express',
        placedAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        estimatedDelivery: 'Tomorrow, by 7:00 PM',
      },
    ];
  });

  // Customer Inquiries
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    return [
      {
        id: 'inq-101',
        name: 'Karan Mehra',
        email: 'karan@streetwearindia.com',
        phone: '+91 98111 22334',
        subject: 'Custom Drop Collab & Wholesale',
        message: 'Hey Vedanth & Ruthvik, love the heavyweight 400 GSM hoodies! Wondering if you offer wholesale batch orders for college fest merchandise in Mumbai?',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        status: 'unread',
      },
    ];
  });

  // Promo code
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);

  // Modals & Navigation
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState(false);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [isPoliciesOpen, setIsPoliciesOpen] = useState<string | null>(null);
  const [isDeploymentGuideOpen, setIsDeploymentGuideOpen] = useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync products to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // storage quota
    }
  }, [products]);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // storage quota
    }
  }, [cart]);

  // Sync wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // storage quota
    }
  }, [wishlist]);

  // Sync orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // storage quota
    }
  }, [orders]);

  // Sync inquiries to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    } catch {
      // storage quota
    }
  }, [inquiries]);

  // Product actions
  const addProduct = (newProdData: Omit<Product, 'id' | 'createdAt'>) => {
    const newId = `vik-prod-${Date.now()}`;
    const product: Product = {
      ...newProdData,
      id: newId,
      createdAt: new Date().toISOString().split('T')[0],
      rating: newProdData.rating || 5.0,
      reviewsCount: newProdData.reviewsCount || 1,
    };
    setProducts((prev) => [product, ...prev]);
    showToast(`Added "${product.title}" to catalog`, 'success');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    // If currently opened in modal, update it too
    if (selectedProduct && selectedProduct.id === updated.id) {
      setSelectedProduct(updated);
    }
    showToast(`Updated "${updated.title}" successfully`, 'success');
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // Remove from cart if present
    setCart((prev) => prev.filter((item) => item.productId !== id));
    // Remove from wishlist
    setWishlist((prev) => prev.filter((pId) => pId !== id));
    if (selectedProduct && selectedProduct.id === id) {
      setSelectedProduct(null);
    }
    showToast(`Removed "${target?.title || 'Product'}" from store`, 'info');
  };

  const resetProductsToDefault = () => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    showToast('Catalog reset to curated VIK drops', 'info');
  };

  // Cart operations
  const addToCart = (product: Product, size: string, color: string, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.selectedSize === size && item.selectedColor === color
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${size}-${color}-${Date.now()}`,
          productId: product.id,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
        };
        return [...prev, newItem];
      }
    });

    showToast(`Added ${product.title} (${size}) to Bag`, 'success');
  };

  const updateCartQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Item removed from Bag', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  // Calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 1499;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  // Calculate discounts
  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountType === 'percentage') {
      discountAmount = Math.round((cartSubtotal * appliedPromo.value) / 100);
    } else if (appliedPromo.discountType === 'fixed') {
      discountAmount = Math.min(cartSubtotal, appliedPromo.value);
    }
  }

  // Shipping logic: Free if subtotal >= 1499 or if FREESHIP applied or empty
  let baseShipping = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 99;
  if (appliedPromo?.code === 'FREESHIP') {
    baseShipping = 0;
  }
  const shippingFee = baseShipping;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  // Promo code engine
  const applyPromoCode = (inputCode: string) => {
    const clean = inputCode.trim().toUpperCase();
    const promo = AVAILABLE_PROMOS[clean];
    if (!promo) {
      return { success: false, message: 'Invalid coupon code. Try VIKFIRST15 or LEGACY20' };
    }
    if (cartSubtotal < promo.minOrderValue) {
      return {
        success: false,
        message: `Min order value for ${promo.code} is ₹${promo.minOrderValue.toLocaleString('en-IN')}`,
      };
    }
    setAppliedPromo(promo);
    showToast(`Coupon ${promo.code} applied! (${promo.description})`, 'success');
    return { success: true, message: `Promo applied: ${promo.description}` };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showToast('Promo code removed', 'info');
  };

  // Wishlist operations
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from Wishlist', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to Wishlist', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Orders
  const createOrder = (orderData: Omit<Order, 'id' | 'placedAt' | 'trackingNumber' | 'courierPartner' | 'estimatedDelivery'>): Order => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      ...orderData,
      id: `VIK-${new Date().getFullYear()}-${randomSuffix}`,
      trackingNumber: `DL-AIR-${Math.floor(1000000 + Math.random() * 9000000)}`,
      courierPartner: 'Delhivery Air Express',
      placedAt: new Date().toISOString(),
      estimatedDelivery: '3 to 5 business days',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastPlacedOrder(newOrder);
    clearCart();
    setAppliedPromo(null);
    showToast(`Order #${newOrder.id} confirmed!`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['orderStatus']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: status } : o))
    );
    showToast(`Order ${orderId} updated to "${status.toUpperCase()}"`, 'info');
  };

  const findOrderById = (orderId: string) => {
    const clean = orderId.trim().toUpperCase();
    return orders.find(
      (o) => o.id.toUpperCase() === clean || o.trackingNumber.toUpperCase() === clean
    );
  };

  // Customer Inquiries
  const submitInquiry = (data: Omit<CustomerInquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: CustomerInquiry = {
      ...data,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'unread',
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    showToast('Your message has been sent to Vedanth & Ruthvik!', 'success');
  };

  const updateInquiryStatus = (inquiryId: string, status: CustomerInquiry['status']) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === inquiryId ? { ...inq, status } : inq))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProductsToDefault,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        selectedSizeFilter,
        setSelectedSizeFilter,
        sortBy,
        setSortBy,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        shippingFee,
        discountAmount,
        cartTotal,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        freeShippingThreshold,
        amountNeededForFreeShipping,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        createOrder,
        updateOrderStatus,
        findOrderById,
        inquiries,
        submitInquiry,
        updateInquiryStatus,
        selectedProduct,
        setSelectedProduct,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isAdminOpen,
        setIsAdminOpen,
        isOrderTrackingOpen,
        setIsOrderTrackingOpen,
        isSizeChartOpen,
        setIsSizeChartOpen,
        isPoliciesOpen,
        setIsPoliciesOpen,
        isDeploymentGuideOpen,
        setIsDeploymentGuideOpen,
        lastPlacedOrder,
        setLastPlacedOrder,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
