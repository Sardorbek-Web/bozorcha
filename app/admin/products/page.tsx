"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useProductStore } from "../../../store/use-product-store";
import { useCategoryStore } from "../../../store/use-category-store";
import { useAuthStore } from "../../../store/use-auth-store";
import { useHydrated } from "../../../store/use-hydrated";

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

export default function AdminProductsPage() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const products = useProductStore((state) => state.products);
  const addProduct = useProductStore((state) => state.addProduct);
  const removeProduct = useProductStore((state) => state.removeProduct);
  const categories = useCategoryStore((state) => state.categories);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Kiyimlar");
  const [imageType, setImageType] = useState<
    "shirt" | "footprints" | "watch" | "headphones"
  >("shirt");
  const [sizes, setSizes] = useState("");
  const [colors, setColors] = useState("");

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
          <p className="mt-2 text-sm text-gray-500">
            Bu sahifaga faqat admin kira oladi.
          </p>
          <Link
            href="/login"
            className="mt-4 inline-flex rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
          >
            Admin sifatida kirish
          </Link>
        </div>
      </main>
    );
  }

  function handleAddProduct() {
    if (!name.trim() || !price.trim() || !description.trim()) return;

    addProduct({
      name: name.trim(),
      price: Number(price),
      oldPrice: oldPrice.trim() ? Number(oldPrice) : undefined,
      description: description.trim(),
      category,
      imageType,
      sizes: sizes.trim()
        ? sizes.split(",").map((s) => s.trim())
        : ["Standart"],
      colors: colors.trim()
        ? colors.split(",").map((c) => c.trim())
        : ["Standart"],
    });

    setName("");
    setPrice("");
    setOldPrice("");
    setDescription("");
    setCategory(categories[0]?.name || "Kiyimlar");
    setImageType("shirt");
    setSizes("");
    setColors("");
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-10">
      <section className="mx-auto w-full max-w-4xl px-4 pt-6">
        <div className="mb-6">
          <p className="text-xs text-gray-500">Bozorcha</p>
          <h1 className="text-2xl font-bold text-gray-900">Mahsulotlar paneli</h1>
        </div>

        <div className="mb-6 rounded-[24px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Mahsulot qo‘shish
          </h2>

          <div className="grid gap-3 md:grid-cols-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mahsulot nomi"
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            >
              {categories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Narx"
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <input
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              placeholder="Eski narx (ixtiyoriy)"
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <select
              value={imageType}
              onChange={(e) =>
                setImageType(
                  e.target.value as
                    | "shirt"
                    | "footprints"
                    | "watch"
                    | "headphones"
                )
              }
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            >
              <option value="shirt">Kiyim icon</option>
              <option value="footprints">Oyoq kiyim icon</option>
              <option value="watch">Aksesuar icon</option>
              <option value="headphones">Elektronika icon</option>
            </select>

            <input
              value={sizes}
              onChange={(e) => setSizes(e.target.value)}
              placeholder="O‘lchamlar: XS, S, M yoki 39, 40, 41"
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <input
              value={colors}
              onChange={(e) => setColors(e.target.value)}
              placeholder="Ranglar: Qora, Oq, Ko‘k"
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none md:col-span-2"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mahsulot tavsifi"
              rows={4}
              className="w-full resize-none rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none md:col-span-2"
            />
          </div>

          <button
            onClick={handleAddProduct}
            className="mt-4 rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white"
          >
            Mahsulot qo‘shish
          </button>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Mavjud mahsulotlar
          </h2>

          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-start justify-between gap-4 rounded-2xl bg-[#f5f5f7] p-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{product.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{product.category}</p>
                  <p className="mt-1 text-sm font-medium text-gray-900">
                    {formatPrice(product.price)}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    slug: {product.slug}
                  </p>
                </div>

                <button
                  onClick={() => removeProduct(product.id)}
                  className="rounded-full bg-white p-2 text-gray-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}