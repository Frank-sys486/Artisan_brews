import { createContext, useContext, useState, ReactNode } from "react";
import { Product, MilkType, SweetnessLevel, Temperature, Size } from "./products";
import { useToast } from "@/hooks/use-toast";

export interface CartItem extends Product {
  quantity: number;
  cartId: string; // Unique ID for cart item to handle different customizations
  selectedMilk?: MilkType;
  selectedSweetness?: SweetnessLevel;
  selectedTemperature?: Temperature;
  selectedSize?: Size;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity: number, customizations?: Partial<CartItem>) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addToCart = (product: Product, quantity: number, customizations: Partial<CartItem> = {}) => {
    const newItem: CartItem = {
      ...product,
      quantity,
      cartId: Math.random().toString(36).substr(2, 9),
      ...customizations,
    };

    setItems((current) => [...current, newItem]);
    
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your order.`,
    });
  };

  const removeFromCart = (cartId: string) => {
    setItems((current) => current.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(cartId);
      return;
    }
    setItems((current) =>
      current.map((item) =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, item) => {
    let itemPrice = item.price;
    if (item.selectedSize === 'large') itemPrice += 0.75;
    if (item.selectedMilk === 'oat' || item.selectedMilk === 'almond') itemPrice += 0.50;
    
    return sum + itemPrice * item.quantity;
  }, 0);
  
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
