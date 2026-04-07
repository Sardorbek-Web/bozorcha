import { create } from "zustand";
import { persist } from "zustand/middleware";

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: "order" | "payment" | "delivery" | "system";
  isRead: boolean;
  createdAt: string;
};

type NotificationStore = {
  notifications: NotificationItem[];
  addNotification: (notification: NotificationItem) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  unreadCount: () => number;
  clearNotifications: () => void;
};

const initialNotifications: NotificationItem[] = [
  {
    id: "n1",
    title: "Yangi buyurtma",
    message: "Buyurtmangiz qabul qilindi. Operator uni tekshiradi.",
    type: "order",
    isRead: false,
    createdAt: "Bugun, 19:20",
  },
  {
    id: "n2",
    title: "To‘lov tekshirilmoqda",
    message: "Chek yuklandi. Operator tasdiqlash jarayonida.",
    type: "payment",
    isRead: false,
    createdAt: "Bugun, 19:35",
  },
];

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set, get) => ({
      notifications: initialNotifications,

      addNotification: (notification) =>
        set((state) => ({
          notifications: [notification, ...state.notifications],
        })),

      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((item) =>
            item.id === id ? { ...item, isRead: true } : item
          ),
        })),

      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((item) => ({
            ...item,
            isRead: true,
          })),
        })),

      unreadCount: () =>
        get().notifications.filter((item) => !item.isRead).length,

      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: "bozorcha-notifications",
    }
  )
);