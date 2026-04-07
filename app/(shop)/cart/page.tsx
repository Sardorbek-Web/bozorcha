"use client";

import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Shirt,
  Footprints,
  Watch,
  Headphones,
} from "lucide-react";
import { useCartStore } from "../../../store/use-cart-store";
import { useHydrated } from "../../../store/use-hydrated";

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function ProductIcon({
  type,
}: {
  type: "shirt" | "footprints" | "watch" | "headphones";
}) {
  if (type === "shirt") return <Shirt className="h-8 w-8" />;
  if (type === "footprints") return <Footprints className="h-8 w-8" />;
  if (type === "watch") return <Watch className="h-8 w-8" />;
  return <Headphones className="h-8 w-8" />;
}

export default function CartPage() {
  const hydrated = useHydrated();

  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const totalPrice = useCartStore((state) => state.totalPrice());

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <p className="text-sm text-gray-500">Yuklanmoqda...</p>
        </section>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <div className="mb-4">
            <p className="text-xs text-gray-500">Bozorcha</p>
            <h1 className="text-2xl font-bold text-gray-900">Savat</h1>
          </div>

          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <div className="mb-3 text-gray-700">
              <ShoppingBag className="h-10 w-10" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Savat hozircha bo‘sh</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Katalogdan mahsulot tanlab, savatga qo‘shganingdan keyin shu yerda ko‘rinadi.
            </p>

            <Link
              href="/catalog"
              className="mt-4 inline-flex rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
            >
              Katalogga o‘tish
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-32">
      <section className="mx-auto w-full max-w-md px-4 pt-6">
        <div className="mb-4">
          <p className="text-xs text-gray-500">Bozorcha</p>
          <h1 className="text-2xl font-bold text-gray-900">Savat</h1>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
              className="rounded-[24px] bg-white p-4 shadow-sm"
            >
              <div className="flex gap-3">
                <div className="flex h-20 w-20 items-center justify-center rounded-[20px] bg-[#f3f4f6] text-gray-700">
                  <ProductIcon type={item.imageType} />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm font-bold text-gray-900">
                        {formatPrice(item.price)}
                      </p>

                      <div className="mt-1 space-y-1 text-xs text-gray-500">
                        {item.selectedSize && <p>O‘lcham: {item.selectedSize}</p>}
                        {item.selectedColor && <p>Rang: {item.selectedColor}</p>}
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        removeItem(item.id, item.selectedSize, item.selectedColor)
                      }
                      className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          decreaseQuantity(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f7] text-gray-700"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <span className="min-w-6 text-center text-sm font-semibold text-gray-900">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f7] text-gray-700"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-sm font-bold text-gray-900">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-[24px] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Umumiy summa</span>
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(totalPrice)}
            </span>
          </div>

          <Link
            href="/checkout"
            className="mt-4 flex w-full items-center justify-center rounded-2xl bg-black px-4 py-4 text-base font-semibold text-white"
          >
            Buyurtma berish
          </Link>
        </div>
      </section>
    </main>
  );
}