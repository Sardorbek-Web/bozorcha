"use client";

import Link from "next/link";
import {
  Heart,
  Shirt,
  Footprints,
  Watch,
  Headphones,
} from "lucide-react";
import { useFavoriteStore } from "../../../store/use-favorite-store";
import { useHydrated } from "../../../store/use-hydrated";

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function ProductIcon({
  type,
}: {
  type: "shirt" | "footprints" | "watch" | "headphones";
}) {
  if (type === "shirt") return <Shirt className="h-10 w-10" />;
  if (type === "footprints") return <Footprints className="h-10 w-10" />;
  if (type === "watch") return <Watch className="h-10 w-10" />;
  return <Headphones className="h-10 w-10" />;
}

export default function FavoritesPage() {
  const hydrated = useHydrated();
  const items = useFavoriteStore((s) => s.items);
  const toggleFavorite = useFavoriteStore((s) => s.toggleFavorite);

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
            <h1 className="text-2xl font-bold text-gray-900">Sevimlilar</h1>
          </div>

          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">
              Hozircha sevimlilar yo‘q
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Yoqtirgan mahsulotlaringni yurakcha bosib shu yerga saqlashing mumkin.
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
    <main className="min-h-screen bg-[#f5f5f7] pb-28">
      <section className="mx-auto w-full max-w-md px-4 pt-6">
        <div className="mb-4">
          <p className="text-xs text-gray-500">Bozorcha</p>
          <h1 className="text-2xl font-bold text-gray-900">Sevimlilar</h1>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative rounded-[22px] bg-white p-3 shadow-sm"
            >
              <button
                onClick={() => toggleFavorite(item)}
                className="absolute right-3 top-3 z-10"
              >
                <Heart className="h-5 w-5 fill-red-500 text-red-500" />
              </button>

              <Link href={`/product/${item.slug}`}>
                <div className="mb-3 flex h-32 items-center justify-center rounded-[18px] bg-[#f3f4f6] text-gray-700">
                  <ProductIcon type={item.imageType} />
                </div>

                <h2 className="min-h-[40px] text-sm font-semibold text-gray-900">
                  {item.name}
                </h2>

                <p className="mt-2 text-sm font-bold text-gray-900">
                  {formatPrice(item.price)}
                </p>

                {item.oldPrice ? (
                  <p className="text-xs text-gray-400 line-through">
                    {formatPrice(item.oldPrice)}
                  </p>
                ) : null}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}