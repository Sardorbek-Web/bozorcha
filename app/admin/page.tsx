"use client";

import Link from "next/link";
import { useOrderStore } from "../../store/use-order-store";
import { useNotificationStore } from "../../store/use-notification-store";
import { useAuthStore } from "../../store/use-auth-store";
import { useHydrated } from "../../store/use-hydrated";

const statuses = [
  "operator tasdiqlaydi",
  "to‘lov tasdiqlandi",
  "tayyorlanmoqda",
  "jo‘natildi",
  "yetkazildi",
  "bekor qilindi",
] as const;

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function getNotificationMessage(status: string, orderId: string) {
  if (status === "operator tasdiqlaydi") {
    return {
      title: "Buyurtma tekshirilmoqda",
      message: `${orderId} buyurtma operator tomonidan tekshirilmoqda.`,
      type: "order" as const,
    };
  }

  if (status === "to‘lov tasdiqlandi") {
    return {
      title: "To‘lov tasdiqlandi",
      message: `${orderId} buyurtma uchun to‘lov tasdiqlandi.`,
      type: "payment" as const,
    };
  }

  if (status === "tayyorlanmoqda") {
    return {
      title: "Buyurtma tayyorlanmoqda",
      message: `${orderId} buyurtma tayyorlash jarayoniga o‘tdi.`,
      type: "system" as const,
    };
  }

  if (status === "jo‘natildi") {
    return {
      title: "Buyurtma jo‘natildi",
      message: `${orderId} buyurtma yo‘lga chiqarildi.`,
      type: "delivery" as const,
    };
  }

  if (status === "yetkazildi") {
    return {
      title: "Buyurtma yetkazildi",
      message: `${orderId} buyurtma muvaffaqiyatli yetkazildi.`,
      type: "delivery" as const,
    };
  }

  return {
    title: "Buyurtma bekor qilindi",
    message: `${orderId} buyurtma bekor qilindi.`,
    type: "system" as const,
  };
}

export default function AdminPage() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);

  const orders = useOrderStore((state) => state.orders);
  const updateStatus = useOrderStore((state) => state.updateStatus);
  const addNotification = useNotificationStore((state) => state.addNotification);

  function handleStatusChange(
    id: string,
    status:
      | "operator tasdiqlaydi"
      | "to‘lov tasdiqlandi"
      | "tayyorlanmoqda"
      | "jo‘natildi"
      | "yetkazildi"
      | "bekor qilindi"
  ) {
    updateStatus(id, status);

    const notificationData = getNotificationMessage(status, id);

    addNotification({
      id: crypto.randomUUID(),
      title: notificationData.title,
      message: notificationData.message,
      type: notificationData.type,
      isRead: false,
      createdAt: "Hozirgina",
    });
  }

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] p-6">
        <p className="text-sm text-gray-500">Yuklanmoqda...</p>
      </main>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <main className="min-h-screen bg-[#f5f5f7] p-6">
        <div className="mx-auto max-w-md rounded-[24px] bg-white p-6 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900">Admin panel yopiq</h1>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Bu sahifaga faqat admin kira oladi.
          </p>

          <div className="mt-4">
            <Link
              href="/login"
              className="inline-flex rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
            >
              Admin sifatida kirish
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-8">
      <section className="mx-auto w-full max-w-3xl px-4 pt-6">
        <div className="mb-6">
          <p className="text-xs text-gray-500">Bozorcha</p>
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Buyurtmalar yo‘q</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Foydalanuvchi checkout qilgandan keyin buyurtmalar shu yerda ko‘rinadi.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-[24px] bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      {order.id}
                    </h2>
                    <p className="mt-1 text-sm text-gray-700">
                      {order.fullName}
                    </p>
                    <p className="text-sm text-gray-500">{order.phone}</p>
                    <p className="text-sm text-gray-500">{order.address}</p>
                    {order.note ? (
                      <p className="mt-2 text-sm text-gray-600">
                        Izoh: {order.note}
                      </p>
                    ) : null}
                    <p className="mt-2 text-xs text-gray-400">
                      {order.createdAt}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-500">Umumiy summa</p>
                    <p className="text-base font-bold text-gray-900">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                </div>

                {order.proofImage ? (
                  <img
                    src={order.proofImage}
                    alt={order.proofFileName || "Chek rasmi"}
                    className="mb-4 h-56 w-full rounded-2xl object-cover"
                  />
                ) : null}

                {order.proofFileName ? (
                  <p className="mb-4 text-xs text-gray-500">
                    Chek: {order.proofFileName}
                  </p>
                ) : null}

                <div className="mb-4">
                  <p className="mb-2 text-sm font-semibold text-gray-900">
                    Status
                  </p>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(
                        order.id,
                        e.target.value as
                          | "operator tasdiqlaydi"
                          | "to‘lov tasdiqlandi"
                          | "tayyorlanmoqda"
                          | "jo‘natildi"
                          | "yetkazildi"
                          | "bekor qilindi"
                      )
                    }
                    className="w-full rounded-xl bg-[#f5f5f7] p-3 text-sm outline-none"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="mb-2 text-sm font-semibold text-gray-900">
                    Mahsulotlar
                  </p>

                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div
                        key={`${order.id}-${index}`}
                        className="rounded-2xl bg-[#f5f5f7] px-3 py-3 text-sm text-gray-700"
                      >
                        {item.name} ({item.quantity} ta)
                        {item.selectedSize ? ` • ${item.selectedSize}` : ""}
                        {item.selectedColor ? ` • ${item.selectedColor}` : ""}
                        <span className="ml-2 font-medium">
                          — {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}