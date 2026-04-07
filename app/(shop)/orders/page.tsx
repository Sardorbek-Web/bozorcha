"use client";

import {
  Clock3,
  CheckCircle2,
  PackageCheck,
  Truck,
  XCircle,
} from "lucide-react";
import { useOrderStore } from "../../../store/use-order-store";
import { useHydrated } from "../../../store/use-hydrated";

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function getStatusIcon(status: string) {
  if (status === "operator tasdiqlaydi") return Clock3;
  if (status === "to‘lov tasdiqlandi") return CheckCircle2;
  if (status === "tayyorlanmoqda") return PackageCheck;
  if (status === "jo‘natildi" || status === "yetkazildi") return Truck;
  return XCircle;
}

export default function OrdersPage() {
  const hydrated = useHydrated();
  const orders = useOrderStore((state) => state.orders);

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
        <div className="mb-4">
          <p className="text-xs text-gray-500">Bozorcha</p>
          <h1 className="text-2xl font-bold text-gray-900">Buyurtmalar</h1>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">
              Hali buyurtmalar yo‘q
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Buyurtma berganingdan keyin uning holati shu yerda chiqadi.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => {
              const Icon = getStatusIcon(order.status);

              return (
                <div
                  key={order.id}
                  className="rounded-[24px] bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f5f7] text-gray-800">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <h2 className="text-sm font-bold text-gray-900">
                          {order.id}
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                          {order.status}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {order.createdAt}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-gray-900">
                      {formatPrice(order.total)}
                    </p>
                  </div>

                  {order.proofImage ? (
                    <img
                      src={order.proofImage}
                      alt={order.proofFileName || "Chek rasmi"}
                      className="mt-3 h-44 w-full rounded-2xl object-cover"
                    />
                  ) : null}

                  {order.proofFileName ? (
                    <p className="mt-2 text-xs text-gray-500">
                      Chek: {order.proofFileName}
                    </p>
                  ) : null}

                  <div className="mt-3 space-y-2">
                    {order.items.map((item, index) => (
                      <div
                        key={`${order.id}-${index}`}
                        className="rounded-2xl bg-[#f5f5f7] px-3 py-3 text-sm text-gray-700"
                      >
                        {item.name} ({item.quantity} ta)
                        {item.selectedSize ? ` • ${item.selectedSize}` : ""}
                        {item.selectedColor ? ` • ${item.selectedColor}` : ""}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}