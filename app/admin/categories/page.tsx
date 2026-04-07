"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCategoryStore } from "../../../store/use-category-store";
import { useAuthStore } from "../../../store/use-auth-store";
import { useHydrated } from "../../../store/use-hydrated";

export default function AdminCategoriesPage() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const categories = useCategoryStore((state) => state.categories);
  const addCategory = useCategoryStore((state) => state.addCategory);
  const removeCategory = useCategoryStore((state) => state.removeCategory);

  const [name, setName] = useState("");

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

  function handleAdd() {
    if (!name.trim()) return;
    addCategory(name);
    setName("");
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-10">
      <section className="mx-auto w-full max-w-3xl px-4 pt-6">
        <div className="mb-6">
          <p className="text-xs text-gray-500">Bozorcha</p>
          <h1 className="text-2xl font-bold text-gray-900">Kategoriyalar</h1>
        </div>

        <div className="mb-6 rounded-[24px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Kategoriya qo‘shish
          </h2>

          <div className="flex gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Kategoriya nomi"
              className="flex-1 rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <button
              onClick={handleAdd}
              className="rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white"
            >
              Qo‘shish
            </button>
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">
            Mavjud kategoriyalar
          </h2>

          <div className="space-y-3">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between rounded-2xl bg-[#f5f5f7] px-4 py-3"
              >
                <span className="text-sm font-medium text-gray-900">
                  {category.name}
                </span>

                <button
                  onClick={() => removeCategory(category.id)}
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