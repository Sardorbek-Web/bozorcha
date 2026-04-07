import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "../types";

type AddToCartPayload = {
  id: number;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  imageType: "shirt" | "footprints" | "watch" | "headphones";
  selectedSize?: string;
  selectedColor?: string;
};

type CartStore = {
  items: CartItem[];
  addItem: (item: AddToCartPayload) => void;
  removeItem: (
    id: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  increaseQuantity: (
    id: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  decreaseQuantity: (
    id: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find(
            (cartItem) =>
              cartItem.id === item.id &&
              cartItem.selectedSize === item.selectedSize &&
              cartItem.selectedColor === item.selectedColor
          );

          if (existingItem) {
            return {
              items: state.items.map((cartItem) =>
                cartItem.id === item.id &&
                cartItem.selectedSize === item.selectedSize &&
                cartItem.selectedColor === item.selectedColor
                  ? { ...cartItem, quantity: cartItem.quantity + 1 }
                  : cartItem
              ),
            };
          }

          return {
            items: [...state.items, { ...item, quantity: 1 }],
          };
        }),

      removeItem: (id, selectedSize, selectedColor) =>
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.id === id &&
                item.selectedSize === selectedSize &&
                item.selectedColor === selectedColor
              )
          ),
        })),

      increaseQuantity: (id, selectedSize, selectedColor) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        })),

      decreaseQuantity: (id, selectedSize, selectedColor) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id &&
              item.selectedSize === selectedSize &&
              item.selectedColor === selectedColor
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      clearCart: () => set({ items: [] }),

      totalItems: () =>
        get().items.reduce((total, item) => total + item.quantity, 0),

      totalPrice: () =>
        get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
    }),
    {
      name: "bozorcha-cart",
    }
  )
);