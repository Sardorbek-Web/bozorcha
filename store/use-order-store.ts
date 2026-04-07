import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderItem = {
  name: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  price: number;
};

export type Order = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  note?: string;
  total: number;
  status:
    | "operator tasdiqlaydi"
    | "to‘lov tasdiqlandi"
    | "tayyorlanmoqda"
    | "jo‘natildi"
    | "yetkazildi"
    | "bekor qilindi";
  items: OrderItem[];
  createdAt: string;
  proofImage?: string;
  proofFileName?: string;
};

type OrderStore = {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateStatus: (id: string, status: Order["status"]) => void;
  clearOrders: () => void;
};

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [],

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
        })),

      updateStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, status } : order
          ),
        })),

      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "bozorcha-orders",
    }
  )
);