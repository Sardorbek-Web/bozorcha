"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Shirt,
  Footprints,
  Watch,
  Headphones,
  ArrowLeft,
  Heart,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { useCartStore } from "../../../store/use-cart-store";
import { useFavoriteStore } from "../../../store/use-favorite-store";
import { useCategoryStore } from "../../../store/use-category-store";
import { useHydrated } from "../../../store/use-hydrated";
import type { DbProduct } from "../../../types/db";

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

type SortType = "recommended" | "price-asc" | "price-desc" | "name-asc";

export default function CatalogPage() {
  const hydrated = useHydrated();
  const categories = useCategoryStore((state) => state.categories);
  const addItem = useCartStore((state) => state.addItem);
  const totalItems = useCartStore((state) => state.totalItems());
  const toggleFavorite = useFavoriteStore((s) => s.toggleFavorite);
  const isFavorite = useFavoriteStore((s) => s.isFavorite);

  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<SortType>("recommended");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      const res = await fetch("/api/products");
      const json = await res.json();
      setProducts(json.products || []);
      setLoading(false);
    }

    if (hydrated) {
      loadProducts();
    }
  }, [hydrated]);

  const filteredProducts = useMemo(() => {
    const min = minPrice.trim() ? Number(minPrice) : null;
    const max = maxPrice.trim() ? Number(maxPrice) : null;
    const searchText = search.trim().toLowerCase();

    let result = products.filter((product) => {
      const categoryName = product.categories?.name || "";
      const matchesCategory =
        selectedCategory === "Barchasi" || categoryName === selectedCategory;

      const matchesSearch =
        searchText.length === 0 ||
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText) ||
        categoryName.toLowerCase().includes(searchText) ||
        product.colors.some((color) => color.toLowerCase().includes(searchText)) ||
        product.sizes.some((size) => size.toLowerCase().includes(searchText));

      const matchesMin = min === null || product.price >= min;
      const matchesMax = max === null || product.price <= max;

      return matchesCategory && matchesSearch && matchesMin && matchesMax;
    });

    if (sortBy === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === "name-asc") result = [...result].sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [products, selectedCategory, search, minPrice, maxPrice, sortBy]);

  function resetFilters() {
    setSelectedCategory("Barchasi");
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("recommended");
  }

  if (!hydrated || loading) {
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
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Bozorcha</p>
            <h1 className="text-2xl font-bold text-gray-900">Katalog</h1>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Ortga
          </Link>
        </div>

        {totalItems > 0 && (
          <Link
            href="/cart"
            className="mb-4 flex items-center justify-between rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
          >
            <span>Savatda {totalItems} ta mahsulot bor</span>
            <span>Ochish</span>
          </Link>
        )}

        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mahsulot qidirish..."
            className="w-full rounded-2xl border-0 bg-white py-3 pl-11 pr-12 text-sm outline-none ring-1 ring-gray-100 placeholder:text-gray-400"
          />

          {search.trim().length > 0 && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mb-4 flex gap-2">
          <button
            onClick={() => setShowFilters((prev) => !prev)}
            className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filter
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortType)}
            className="flex-1 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm outline-none"
          >
            <option value="recommended">Tavsiya</option>
            <option value="price-asc">Arzon → Qimmat</option>
            <option value="price-desc">Qimmat → Arzon</option>
            <option value="name-asc">Nom bo‘yicha</option>
          </select>
        </div>

        {showFilters && (
          <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
            <div className="mb-3 grid grid-cols-2 gap-3">
              <input
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min narx"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />
              <input
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max narx"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />
            </div>

            <button
              onClick={resetFilters}
              className="rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
            >
              Filterni tozalash
            </button>
          </div>
        )}

        <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedCategory("Barchasi")}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium shadow-sm ${
              selectedCategory === "Barchasi"
                ? "bg-black text-white"
                : "bg-white text-gray-700"
            }`}
          >
            Barchasi
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.name)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium shadow-sm ${
                selectedCategory === category.name
                  ? "bg-black text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Hech narsa topilmadi</h2>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="relative rounded-[22px] bg-white p-3 shadow-sm"
              >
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
                  className="absolute right-3 top-3 z-10"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isFavorite(product.id)
                        ? "fill-red-500 text-red-500"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                <Link href={`/product/${product.slug}`}>
                  <div className="mb-3 flex h-32 items-center justify-center overflow-hidden rounded-[18px] bg-[#f3f4f6] text-gray-700">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ProductIcon type={product.image_type} />
                    )}
                  </div>

                  <h3 className="min-h-[40px] text-sm font-semibold text-gray-900">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {product.categories?.name || ""}
                  </p>

                  <div className="mt-2">
                    <p className="text-sm font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </p>

                    {product.old_price ? (
                      <p className="text-xs text-gray-400 line-through">
                        {formatPrice(product.old_price)}
                      </p>
                    ) : null}
                  </div>
                </Link>

                <button
                  onClick={() =>
                    addItem({
                      id: product.id,
                      slug: product.slug,
                      name: product.name,
                      price: product.price,
                      oldPrice: product.old_price || undefined,
                      imageType: product.image_type,
                    })
                  }
                  className="mt-3 w-full rounded-2xl bg-black px-3 py-2.5 text-sm font-medium text-white"
                >
                  Savatga
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}