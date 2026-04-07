"use client";

import {
  Bell,
  ShoppingBag,
  CreditCard,
  Truck,
  Settings,
  CheckCheck,
} from "lucide-react";
import { useNotificationStore } from "../../../store/use-notification-store";
import { useHydrated } from "../../../store/use-hydrated";

function getNotificationIcon(type: "order" | "payment" | "delivery" | "system") {
  if (type === "order") return <ShoppingBag className="h-5 w-5" />;
  if (type === "payment") return <CreditCard className="h-5 w-5" />;
  if (type === "delivery") return <Truck className="h-5 w-5" />;
  return <Settings className="h-5 w-5" />;
}

export default function NotificationsPage() {
  const hydrated = useHydrated();

  const notifications = useNotificationStore((state) => state.notifications);
  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const markAllAsRead = useNotificationStore((state) => state.markAllAsRead);
  const unreadCount = useNotificationStore((state) => state.unreadCount());

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <p className="text-sm text-gray-500">Yuklanmoqda...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-28">
      <section className="mx-auto w-full max-w-md px-4 pt-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-gray-500">Bozorcha</p>
            <h1 className="text-2xl font-bold text-gray-900">Bildirishnomalar</h1>
          </div>

          <button
            onClick={markAllAsRead}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
          >
            <CheckCheck className="h-4 w-4" />
            Hammasini o‘qildi qilish
          </button>
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f5f7] text-gray-800">
              <Bell className="h-6 w-6" />
            </div>

            <div>
              <p className="text-sm text-gray-500">O‘qilmaganlar</p>
              <p className="text-xl font-bold text-gray-900">{unreadCount}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {notifications.map((item) => (
            <button
              key={item.id}
              onClick={() => markAsRead(item.id)}
              className={`w-full rounded-[24px] p-4 text-left shadow-sm transition ${
                item.isRead ? "bg-white" : "bg-black text-white"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    item.isRead
                      ? "bg-[#f5f5f7] text-gray-800"
                      : "bg-white/10 text-white"
                  }`}
                >
                  {getNotificationIcon(item.type)}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h2
                      className={`text-sm font-bold ${
                        item.isRead ? "text-gray-900" : "text-white"
                      }`}
                    >
                      {item.title}
                    </h2>

                    {!item.isRead && (
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white" />
                    )}
                  </div>

                  <p
                    className={`mt-1 text-sm leading-6 ${
                      item.isRead ? "text-gray-600" : "text-white/80"
                    }`}
                  >
                    {item.message}
                  </p>

                  <p
                    className={`mt-2 text-xs ${
                      item.isRead ? "text-gray-400" : "text-white/60"
                    }`}
                  >
                    {item.createdAt}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}