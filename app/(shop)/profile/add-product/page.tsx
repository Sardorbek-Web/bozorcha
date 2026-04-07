"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ImagePlus } from "lucide-react";
import { useAuthStore } from "../../../../store/use-auth-store";
import { useHydrated } from "../../../../store/use-hydrated";
import { supabase } from "../../../../lib/supabase";

type CategoryItem = {
  id: number;
  name: string;
};

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

export default function AddProductPage() {
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const [name, setName] = useState("");
  const [supplierPrice, setSupplierPrice] = useState("");
  const [profit, setProfit] = useState("30000");
  const [oldPrice, setOldPrice] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageType, setImageType] = useState<
    "shirt" | "footprints" | "watch" | "headphones"
  >("shirt");
  const [sizes, setSizes] = useState("");
  const [colors, setColors] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const finalPrice = useMemo(() => {
    const s = Number(supplierPrice || 0);
    const p = Number(profit || 0);
    return s + p;
  }, [supplierPrice, profit]);

  useEffect(() => {
    async function loadCategories() {
      setLoadingCategories(true);
      const { data } = await supabase
        .from("categories")
        .select("id, name")
        .order("id", { ascending: true });

      const result = data || [];
      setCategories(result);

      if (result.length > 0) {
        setCategoryId(String(result[0].id));
      }

      setLoadingCategories(false);
    }

    loadCategories();
  }, []);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);
    const localUrl = URL.createObjectURL(file);
    setImagePreview(localUrl);
  }

  async function handleSubmit() {
    if (!name.trim() || !supplierPrice.trim() || !description.trim() || !categoryId) {
      setMessage("Majburiy joylarni to‘ldiring");
      return;
    }

    setSaving(true);
    setMessage("");

    let uploadedUrl = "";
    let uploadedPath = "";

    try {
      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const uploadJson = await uploadRes.json();

        if (!uploadJson.success) {
          setMessage("Rasm upload bo‘lmadi");
          setSaving(false);
          return;
        }

        uploadedUrl = uploadJson.url;
        uploadedPath = uploadJson.path;
      }

      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          supplier_price: Number(supplierPrice),
          profit: Number(profit || 30000),
          old_price: oldPrice.trim() ? Number(oldPrice) : null,
          category_id: Number(categoryId),
          image_url: uploadedUrl || null,
          image_path: uploadedPath || null,
          image_type: imageType,
          sizes: sizes.trim()
            ? sizes.split(",").map((s) => s.trim())
            : ["Standart"],
          colors: colors.trim()
            ? colors.split(",").map((c) => c.trim())
            : ["Standart"],
        }),
      });

      const json = await res.json();

      if (!json.success) {
        setMessage("Mahsulot saqlanmadi");
        setSaving(false);
        return;
      }

      setMessage("Mahsulot muvaffaqiyatli qo‘shildi");
      setName("");
      setSupplierPrice("");
      setProfit("30000");
      setOldPrice("");
      setDescription("");
      setImageType("shirt");
      setSizes("");
      setColors("");
      setImageFile(null);
      setImagePreview("");
    } catch {
      setMessage("Server xatosi");
    }

    setSaving(false);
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
          <h1 className="text-xl font-bold text-gray-900">Ruxsat yo‘q</h1>
          <p className="mt-2 text-sm text-gray-500">
            Bu bo‘limga faqat admin kira oladi.
          </p>
          <Link
            href="/profile"
            className="mt-4 inline-flex rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
          >
            Profilga qaytish
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-28">
      <section className="mx-auto w-full max-w-md px-4 pt-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Bozorcha</p>
            <h1 className="text-2xl font-bold text-gray-900">Mahsulot qo‘shish</h1>
          </div>

          <Link
            href="/profile"
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Ortga
          </Link>
        </div>

        <div className="space-y-4">
          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-900">Asosiy ma’lumot</h2>

            <div className="space-y-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mahsulot nomi"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tavsif"
                rows={4}
                className="w-full resize-none rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-900">Narx</h2>

            <div className="space-y-3">
              <input
                value={supplierPrice}
                onChange={(e) => setSupplierPrice(e.target.value)}
                placeholder="Kirim narx"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />

              <input
                value={profit}
                onChange={(e) => setProfit(e.target.value)}
                placeholder="Foyda"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />

              <input
                value={oldPrice}
                onChange={(e) => setOldPrice(e.target.value)}
                placeholder="Eski narx (ixtiyoriy)"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />

              <div className="rounded-2xl bg-black px-4 py-3 text-white">
                <p className="text-xs text-white/70">Saytda chiqadigan narx</p>
                <p className="mt-1 text-base font-bold">{formatPrice(finalPrice)}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-900">Kategoriya va tur</h2>

            <div className="space-y-3">
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                disabled={loadingCategories}
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              >
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <select
                value={imageType}
                onChange={(e) =>
                  setImageType(
                    e.target.value as "shirt" | "footprints" | "watch" | "headphones"
                  )
                }
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              >
                <option value="shirt">Kiyim icon</option>
                <option value="footprints">Oyoq kiyim icon</option>
                <option value="watch">Aksesuar icon</option>
                <option value="headphones">Elektronika icon</option>
              </select>
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-900">O‘lcham va rang</h2>

            <div className="space-y-3">
              <input
                value={sizes}
                onChange={(e) => setSizes(e.target.value)}
                placeholder="Masalan: XS, S, M, L yoki 39, 40, 41"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />

              <input
                value={colors}
                onChange={(e) => setColors(e.target.value)}
                placeholder="Masalan: Qora, Oq, Ko‘k"
                className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-sm font-bold text-gray-900">Rasm</h2>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-gray-300 bg-[#f5f5f7] px-4 py-8 text-center">
              <ImagePlus className="mb-3 h-6 w-6 text-gray-700" />
              <span className="text-sm font-medium text-gray-900">
                Mahsulot rasmi tanlang
              </span>
              <span className="mt-1 text-xs text-gray-500">
                JPG, PNG, WEBP
              </span>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>

            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="mt-3 h-48 w-full rounded-2xl object-cover"
              />
            ) : null}
          </div>

          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            {message ? (
              <p className="mb-3 text-sm text-gray-700">{message}</p>
            ) : null}

            <button
              onClick={handleSubmit}
              disabled={saving}
              className={`flex w-full items-center justify-center rounded-2xl px-4 py-4 text-base font-semibold ${
                saving ? "bg-gray-300 text-gray-500" : "bg-black text-white"
              }`}
            >
              {saving ? "Saqlanmoqda..." : "Mahsulotni qo‘shish"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}