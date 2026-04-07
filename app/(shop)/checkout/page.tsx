"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, Upload, CheckCircle2 } from "lucide-react";
import { useCartStore } from "../../../store/use-cart-store";
import { useOrderStore } from "../../../store/use-order-store";
import { useNotificationStore } from "../../../store/use-notification-store";

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function readFileAsBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(String(reader.result || ""));
    };

    reader.onerror = () => {
      reject(new Error("Faylni o‘qib bo‘lmadi"));
    };

    reader.readAsDataURL(file);
  });
}

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const clearCart = useCartStore((state) => state.clearCart);

  const addOrder = useOrderStore((state) => state.addOrder);
  const addNotification = useNotificationStore((state) => state.addNotification);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [proofName, setProofName] = useState("");
  const [proofImage, setProofImage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => {
    return (
      items.length > 0 &&
      fullName.trim().length > 2 &&
      phone.trim().length > 8 &&
      address.trim().length > 5 &&
      proofName.trim().length > 0 &&
      proofImage.trim().length > 0
    );
  }, [items.length, fullName, phone, address, proofName, proofImage]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setProofName(file.name);

    try {
      const base64 = await readFileAsBase64(file);
      setProofImage(base64);
    } catch {
      setProofImage("");
    }
  }

  async function handleSubmit() {
    if (!canSubmit) return;

    setLoading(true);

    const orderId = `#BZ-${Math.floor(1000 + Math.random() * 9000)}`;
    const createdAt = new Date().toLocaleString("uz-UZ");

    const newOrder = {
      id: orderId,
      fullName,
      phone,
      address,
      note,
      total: totalPrice,
      status: "operator tasdiqlaydi" as const,
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
        price: item.price,
      })),
      createdAt,
      proofImage,
      proofFileName: proofName,
    };

    addOrder(newOrder);

    addNotification({
      id: crypto.randomUUID(),
      title: "Yangi buyurtma",
      message: `${orderId} buyurtma qabul qilindi. Operator tasdiqlashi kutilmoqda.`,
      type: "order",
      isRead: false,
      createdAt: "Hozirgina",
    });

    addNotification({
      id: crypto.randomUUID(),
      title: "To‘lov tekshirilmoqda",
      message: `Chek yuklandi: ${proofName}. Operator tekshiradi.`,
      type: "payment",
      isRead: false,
      createdAt: "Hozirgina",
    });

    try {
      await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          fullName,
          phone,
          address,
          note,
          total: totalPrice,
          items,
        }),
      });
    } catch {}

    setSubmitted(true);
    clearCart();
    setLoading(false);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <div className="mb-4 text-gray-900">
              <CheckCircle2 className="h-12 w-12" />
            </div>

            <h1 className="text-2xl font-bold text-gray-900">
              Buyurtma yuborildi
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Buyurtmangiz qabul qilindi. To‘lov cheki operator tomonidan
              tekshiriladi. Status:{" "}
              <span className="font-semibold text-black">
                operator tasdiqlaydi
              </span>
            </p>

            <div className="mt-5 space-y-3">
              <Link
                href="/orders"
                className="flex w-full items-center justify-center rounded-2xl bg-black px-4 py-4 text-base font-semibold text-white"
              >
                Buyurtmalarni ko‘rish
              </Link>

              <Link
                href="/catalog"
                className="flex w-full items-center justify-center rounded-2xl bg-[#f5f5f7] px-4 py-4 text-base font-semibold text-gray-900"
              >
                Xaridni davom ettirish
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Bozorcha</p>
              <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
            </div>

            <Link
              href="/cart"
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Ortga
            </Link>
          </div>

          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Savat bo‘sh</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Avval mahsulotlarni savatga qo‘shing, keyin buyurtma berishingiz
              mumkin.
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
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Bozorcha</p>
            <h1 className="text-2xl font-bold text-gray-900">
              Buyurtma berish
            </h1>
          </div>

          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Ortga
          </Link>
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-gray-900">
            Mijoz ma’lumotlari
          </h2>

          <div className="space-y-3">
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ism va familiya"
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Telefon raqam"
              className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Manzil"
              rows={3}
              className="w-full resize-none rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Izoh (ixtiyoriy)"
              rows={3}
              className="w-full resize-none rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-gray-900">To‘lov usuli</h2>

          <div className="rounded-2xl bg-[#f5f5f7] p-4">
            <div className="mb-3 flex items-center gap-2 text-gray-900">
              <CreditCard className="h-5 w-5" />
              <span className="text-sm font-semibold">Karta o‘tkazma</span>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium text-gray-900">Karta raqami:</span>{" "}
                8600 1234 5678 9012
              </p>
              <p>
                <span className="font-medium text-gray-900">Karta egasi:</span>{" "}
                BOZORCHA STORE
              </p>
              <p>To‘lov qilgandan keyin chek screenshotini yuklang.</p>
            </div>
          </div>
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-gray-900">Chek yuklash</h2>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-gray-300 bg-[#f5f5f7] px-4 py-8 text-center">
            <Upload className="mb-3 h-6 w-6 text-gray-700" />
            <span className="text-sm font-medium text-gray-900">
              Chek screenshot tanlang
            </span>
            <span className="mt-1 text-xs text-gray-500">
              JPG, PNG yoki WEBP
            </span>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          {proofName && (
            <p className="mt-3 text-sm text-gray-700">
              Yuklangan fayl: <span className="font-medium">{proofName}</span>
            </p>
          )}

          {proofImage && (
            <img
              src={proofImage}
              alt="Chek preview"
              className="mt-3 h-44 w-full rounded-2xl object-cover"
            />
          )}
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-gray-900">
            Buyurtma tarkibi
          </h2>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex items-center justify-between gap-3 rounded-2xl bg-[#f5f5f7] px-3 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.quantity} ta
                    {item.selectedSize ? ` • ${item.selectedSize}` : ""}
                    {item.selectedColor ? ` • ${item.selectedColor}` : ""}
                  </p>
                </div>

                <p className="text-sm font-bold text-gray-900">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-gray-500">Umumiy summa</span>
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(totalPrice)}
            </span>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit || loading}
            className={`flex w-full items-center justify-center rounded-2xl px-4 py-4 text-base font-semibold transition ${
              canSubmit && !loading
                ? "bg-black text-white"
                : "bg-gray-300 text-gray-500"
            }`}
          >
            {loading ? "Yuborilmoqda..." : "Buyurtmani yuborish"}
          </button>
        </div>
      </section>
    </main>
  );
}