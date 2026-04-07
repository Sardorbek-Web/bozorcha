"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Heart,
  Shirt,
  Footprints,
  Watch,
  Headphones,
  ShieldCheck,
  Truck,
  CreditCard,
} from "lucide-react";
import { useCartStore } from "../../../../store/use-cart-store";
import { useFavoriteStore } from "../../../../store/use-favorite-store";
import { useHydrated } from "../../../../store/use-hydrated";
import type { DbProduct } from "../../../../types/db";

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function ProductMainIcon({
  type,
}: {
  type: "shirt" | "footprints" | "watch" | "headphones";
}) {
  if (type === "shirt") return <Shirt className="h-16 w-16" />;
  if (type === "footprints") return <Footprints className="h-16 w-16" />;
  if (type === "watch") return <Watch className="h-16 w-16" />;
  return <Headphones className="h-16 w-16" />;
}

export default function ProductDetailPage() {
  const hydrated = useHydrated();
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";

  const addItem = useCartStore((state) => state.addItem);
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite);
  const isFavorite = useFavoriteStore((state) => state.isFavorite);

  const [product, setProduct] = useState<DbProduct | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  useEffect(() => {
    async function loadProduct() {
      if (!slug) return;

      setLoading(true);

      const res = await fetch("/api/products");
      const json = await res.json();

      const items: DbProduct[] = json.products || [];
      const found = items.find((item) => item.slug === slug) || null;

      setProduct(found);
      setLoading(false);
    }

    if (hydrated) {
      loadProduct();
    }
  }, [hydrated, slug]);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || "");
      setSelectedColor(product.colors?.[0] || "");
    }
  }, [product]);

  const canAddToCart = useMemo(() => {
    if (!product) return false;

    const hasSizes = product.sizes && product.sizes.length > 0;
    const hasColors = product.colors && product.colors.length > 0;

    if (hasSizes && !selectedSize) return false;
    if (hasColors && !selectedColor) return false;

    return true;
  }, [product, selectedSize, selectedColor]);

  if (!hydrated || loading) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <p className="text-sm text-gray-500">Yuklanmoqda...</p>
        </section>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <h1 className="text-lg font-bold text-gray-900">Mahsulot topilmadi</h1>

            <Link
              href="/catalog"
              className="mt-4 inline-flex rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
            >
              Katalogga qaytish
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-28">
      <section className="mx-auto w-full max-w-md px-4 pt-6">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/catalog"
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Ortga
          </Link>

          <button
            onClick={() =>
              toggleFavorite({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                oldPrice: product.old_price || undefined,
                imageType: product.image_type,
              })
            }
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <Heart
              className={`h-5 w-5 ${
                isFavorite(product.id)
                  ? "fill-red-500 text-red-500"
                  : "text-gray-500"
              }`}
            />
          </button>
        </div>

        <div className="mb-4 rounded-[28px] bg-white p-4 shadow-sm">
          <div className="mb-4 flex h-72 items-center justify-center overflow-hidden rounded-[24px] bg-[#f3f4f6] text-gray-700">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <ProductMainIcon type={product.image_type} />
            )}
          </div>

          <div className="mb-3">
            <h1 className="text-xl font-bold text-gray-900">{product.name}</h1>

            <div className="mt-2 flex items-center gap-2">
              <p className="text-lg font-bold text-gray-900">
                {formatPrice(product.price)}
              </p>

              {product.old_price ? (
                <p className="text-sm text-gray-400 line-through">
                  {formatPrice(product.old_price)}
                </p>
              ) : null}
            </div>
          </div>

          <p className="text-sm leading-6 text-gray-600">
            {product.description}
          </p>
        </div>

        {product.sizes && product.sizes.length > 0 ? (
          <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-900">O‘lcham</h2>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;

                return (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-2xl border px-4 py-2 text-sm font-medium transition ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-gray-200 text-gray-700 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {product.colors && product.colors.length > 0 ? (
          <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-900">Rang</h2>

            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => {
                const active = selectedColor === color;

                return (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-2xl border px-4 py-2 text-sm font-medium transition ${
                      active
                        ? "border-black bg-black text-white"
                        : "border-gray-200 text-gray-700 hover:border-black"
                    }`}
                  >
                    {color}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-gray-900">Afzalliklar</h2>

          <div className="space-y-3">
            <FeatureRow
              icon={<ShieldCheck className="h-4 w-4" />}
              text="Sifat nazoratidan o‘tgan mahsulot"
            />
            <FeatureRow
              icon={<Truck className="h-4 w-4" />}
              text="Tez yetkazib berish xizmati"
            />
            <FeatureRow
              icon={<CreditCard className="h-4 w-4" />}
              text="Karta o‘tkazma orqali qulay to‘lov"
            />
          </div>
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-sm font-bold text-gray-900">Kategoriya</h2>
          <p className="text-sm text-gray-600">
            {product.categories?.name || "Kategoriya yo‘q"}
          </p>
        </div>

        <div className="mb-6 flex items-center gap-3">
          <button
            onClick={() =>
              addItem({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                oldPrice: product.old_price || undefined,
                imageType: product.image_type,
                selectedSize,
                selectedColor,
              })
            }
            disabled={!canAddToCart}
            className={`flex-1 rounded-2xl px-4 py-4 text-base font-semibold shadow-lg transition ${
              canAddToCart
                ? "bg-black text-white active:scale-[0.98]"
                : "bg-gray-300 text-gray-500"
            }`}
          >
            Savatga qo‘shish
          </button>
        </div>
      </section>
    </main>
  );
}

function FeatureRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-[#f5f5f7] px-3 py-3 text-sm text-gray-700">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow-sm">
        {icon}
      </div>
      <span>{text}</span>
    </div>
  );
}