"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Address, CartItem, Order, Product, ProductVariant } from "@/types";
import { MOCK_ORDERS } from "@/lib/data/mock-store";
import { STORAGE_KEYS } from "@/constants/order";
import { DEFAULT_STORE_SETTINGS, type StoreSettings } from "@/config/site";

interface ToastMessage {
  id: string;
  text: string;
  type: "success" | "error" | "info";
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: Product[];
  orders: Order[];
  addresses: Address[];
  appliedCoupon: { code: string; discount: number } | null;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, variant: ProductVariant, qty?: number) => void;
  removeFromCart: (variantId: string) => void;
  updateCartQty: (variantId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  setAppliedCoupon: (coupon: { code: string; discount: number } | null) => void;
  addOrder: (order: Order) => void;
  addAddress: (address: Omit<Address, "id">) => void;
  storeSettings: StoreSettings;
  updateStoreSettings: (next: Partial<StoreSettings>) => void;
  showToast: (text: string, type?: "success" | "error" | "info") => void;
  cartCount: number;
  subtotal: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: "addr-default-1",
    full_name: "Aarav Verma",
    phone: "9826112345",
    address_line: "Near Bus Stand, Main Road",
    city: "Bijapur",
    state: "Chhattisgarh",
    pincode: "494444",
    landmark: "Opposite District Hospital",
    is_default: true,
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [addresses, setAddresses] = useState<Address[]>(DEFAULT_ADDRESSES);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(
    DEFAULT_STORE_SETTINGS
  );
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
        const savedWishlist = localStorage.getItem(STORAGE_KEYS.wishlist);
        const savedOrders = localStorage.getItem(STORAGE_KEYS.orders);
        const savedAddresses = localStorage.getItem(STORAGE_KEYS.addresses);
        const savedSettings = localStorage.getItem("fukrey_store_settings");

        if (savedCart) setCart(JSON.parse(savedCart) as CartItem[]);
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist) as Product[]);
        if (savedOrders) setOrders(JSON.parse(savedOrders) as Order[]);
        if (savedAddresses) setAddresses(JSON.parse(savedAddresses) as Address[]);
        if (savedSettings) {
          setStoreSettings({
            ...DEFAULT_STORE_SETTINGS,
            ...(JSON.parse(savedSettings) as Partial<StoreSettings>),
          });
        }
      } catch {
        // ignore storage errors
      }
      setHydrated(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
  }, [addresses, hydrated]);

  const showToast = useCallback(
    (text: string, type: "success" | "error" | "info" = "success") => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, text, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const addToCart = (product: Product, variant: ProductVariant, qty = 1) => {
    if (variant.stock_quantity <= 0) {
      showToast("This size/color is currently out of stock", "error");
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.variant_id === variant.id);
      if (existing) {
        const nextQty = Math.min(variant.stock_quantity, existing.quantity + qty);
        return prev.map((item) =>
          item.variant_id === variant.id ? { ...item, quantity: nextQty } : item
        );
      }

      const newItem: CartItem = {
        id: `ci-${variant.id}`,
        product_id: product.id,
        variant_id: variant.id,
        quantity: Math.min(variant.stock_quantity, qty),
        product: {
          id: product.id,
          name: product.name,
          slug: product.slug,
          brand: product.brand,
          mrp: product.mrp,
          selling_price: variant.price ?? product.selling_price,
          image_url: product.images[0]?.image_url || "",
        },
        variant: {
          id: variant.id,
          sku: variant.sku,
          size: variant.size,
          color: variant.color,
          color_hex: variant.color_hex,
          stock_quantity: variant.stock_quantity,
        },
      };
      return [...prev, newItem];
    });

    showToast(`Added ${product.name} (${variant.size}) to bag`);
    setIsCartOpen(true);
  };

  const removeFromCart = (variantId: string) => {
    setCart((prev) => prev.filter((item) => item.variant_id !== variantId));
  };

  const updateCartQty = (variantId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.variant_id === variantId
          ? { ...item, quantity: Math.min(item.variant.stock_quantity, qty) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast("Removed from Wishlist", "info");
        return prev.filter((p) => p.id !== product.id);
      }
      showToast("Saved to Wishlist");
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string) =>
    wishlist.some((p) => p.id === productId);

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  const addAddress = (addr: Omit<Address, "id">) => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => [newAddr, ...prev]);
    showToast("Delivery address saved");
  };

  const updateStoreSettings = useCallback(
    (next: Partial<StoreSettings>) => {
      setStoreSettings((prev) => {
        const updated = { ...prev, ...next };
        try {
          localStorage.setItem("fukrey_store_settings", JSON.stringify(updated));
        } catch {
          // ignore storage errors
        }
        return updated;
      });
      showToast("Store settings saved");
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.product.selling_price * item.quantity,
        0
      ),
    [cart]
  );

  const contextValue = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      addresses,
      appliedCoupon,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      toggleWishlist,
      isInWishlist,
      setAppliedCoupon,
      addOrder,
      addAddress,
      storeSettings,
      updateStoreSettings,
      showToast,
      cartCount,
      subtotal,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      cart,
      wishlist,
      orders,
      addresses,
      storeSettings,
      updateStoreSettings,
      appliedCoupon,
      isCartOpen,
      cartCount,
      subtotal,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg transition-all ${
              toast.type === "error"
                ? "bg-[#be3144]"
                : toast.type === "info"
                  ? "bg-neutral-800"
                  : "bg-[#111111]"
            }`}
          >
            {toast.text}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
