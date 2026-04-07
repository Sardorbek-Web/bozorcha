"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  Headphones,
  HeartHandshake,
  Shirt,
  ShoppingBag,
  Sparkles,
  Truck,
  Watch,
  Footprints,
} from "lucide-react";
import { useHydrated } from "../../store/use-hydrated";
import {
  useProductStore,
  type ProductItem,
  type ProductImageType,
} from "../../store/use-product-store";

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

function ProductIcon({ type }: { type: ProductImageType }) {
  if (type === "shirt") return <Shirt className="h-10 w-10" />;
  if (type === "footprints") return <Footprints className="h-10 w-10" />;
  if (type === "watch") return <Watch className="h-10 w-10" />;
  return <Headphones className="h-10 w-10" />;
}

const categoryPreview = [
  {
    title: "Kiyimlar",
    subtitle: "XS dan XL gacha",
    icon: <Shirt className="h-6 w-6" />,
  },
  {
    title: "Oyoq kiyim",
    subtitle: "39 dan 43 gacha",
    icon: <Footprints className="h-6 w-6" />,
  },
  {
    title: "Aksesuarlar",
    subtitle: "Soat, sumka, boshqa",
    icon: <Watch className="h-6 w-6" />,
  },
  {
    title: "Elektronika",
    subtitle: "Quloqchin va gadjetlar",
    icon: <Headphones className="h-6 w-6" />,
  },
];

export default function ShopHomePage() {
  const hydrated = useHydrated();
  const products = useProductStore((state) => state.products);

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-[#f5f5f7]">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <p className="text-sm text-gray-500">Yuklanmoqda...</p>
        </section>
      </main>
    );
  }

  const featuredProducts = products.slice(0, 4);

  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-28">
      <section className="mx-auto w-full max-w-md px-4 pt-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-500">Mobil market</p>
            <h1 className="text-2xl font-bold text-gray-900">Bozorcha</h1>
          </div>

          <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
            Online shop
          </div>
        </div>

        <div className="mb-5 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#111827] via-[#0f172a] to-black p-5 text-white shadow-lg">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <ShoppingBag className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-bold leading-tight">
                Bozorcha bilan
                <br />
                qulay xarid qiling
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/70">
                Kiyim, oyoq kiyim, aksesuar va elektronika mahsulotlari bir joyda.
              </p>
            </div>

            <Sparkles className="mt-1 h-5 w-5 text-white/70" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <HeroInfoCard
              icon={<Truck className="h-4 w-4" />}
              title="Tez yetkazish"
              text="1–3 kun ichida"
            />
            <HeroInfoCard
              icon={<CreditCard className="h-4 w-4" />}
              title="Qulay to‘lov"
              text="Karta o‘tkazma"
            />
            <HeroInfoCard
              icon={<HeartHandshake className="h-4 w-4" />}
              title="Ishonchli servis"
              text="Operator tasdiqlaydi"
            />
            <HeroInfoCard
              icon={<ShoppingBag className="h-4 w-4" />}
              title="Ko‘p tanlov"
              text="Turli kategoriyalar"
            />
          </div>

          <Link
            href="/catalog"
            className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-4 text-sm font-semibold text-black"
          >
            Do‘konni ochish
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <SectionHeader
          title="Kategoriyalar"
          actionHref="/catalog"
          actionText="Hammasi"
        />

        <div className="mb-5 grid grid-cols-2 gap-3">
          {categoryPreview.map((item) => (
            <div
              key={item.title}
              className="rounded-[22px] bg-white p-4 shadow-sm"
            >
              <div className="mb-3 text-gray-700">{item.icon}</div>
              <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
              <p className="mt-1 text-xs leading-5 text-gray-500">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

        <SectionHeader
          title="Ommabop mahsulotlar"
          actionHref="/catalog"
          actionText="Ko‘rish"
        />

        <div className="mb-5 space-y-3">
          {featuredProducts.length === 0 ? (
            <div className="rounded-[22px] bg-white p-4 shadow-sm">
              <p className="text-sm text-gray-500">Mahsulotlar hali yo‘q.</p>
            </div>
          ) : (
            featuredProducts.map((product: ProductItem) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-sm"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-[18px] bg-[#f3f4f6] text-gray-700">
                  <ProductIcon type={product.imageType} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-gray-900">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {product.category}
                  </p>

                  <div className="mt-2">
                    <p className="text-sm font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </p>

                    {product.oldPrice ? (
                      <p className="text-xs text-gray-400 line-through">
                        {formatPrice(product.oldPrice)}
                      </p>
                    ) : null}
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 text-gray-400" />
              </Link>
            ))
          )}
        </div>

        <SectionHeader title="Nega aynan Bozorcha?" />

        <div className="mb-5 grid grid-cols-2 gap-3">
          <BenefitCard
            title="Mobilga mos"
            text="Bir qo‘l bilan qulay ishlaydi"
          />
          <BenefitCard
            title="Tez buyurtma"
            text="Savat va checkout sodda"
          />
          <BenefitCard
            title="Real status"
            text="Buyurtma holati ko‘rinadi"
          />
          <BenefitCard
            title="Sevimlilar"
            text="Yoqgan mahsulotni saqlang"
          />
        </div>

        <div className="rounded-[28px] bg-white p-5 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900">
            Hozir xaridni boshlang
          </h3>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Mahsulot tanlang, savatga qo‘shing, to‘lov qiling va chekni yuboring.
            Operator buyurtmangizni tasdiqlaydi.
          </p>

          <div className="mt-4 flex gap-3">
            <Link
              href="/catalog"
              className="flex-1 rounded-2xl bg-black px-4 py-4 text-center text-sm font-semibold text-white"
            >
              Katalogga o‘tish
            </Link>

            <Link
              href="/profile"
              className="flex-1 rounded-2xl bg-[#f5f5f7] px-4 py-4 text-center text-sm font-semibold text-gray-900"
            >
              Profil
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function SectionHeader({
  title,
  actionHref,
  actionText,
}: {
  title: string;
  actionHref?: string;
  actionText?: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>

      {actionHref && actionText ? (
        <Link href={actionHref} className="text-sm font-medium text-gray-600">
          {actionText}
        </Link>
      ) : null}
    </div>
  );
}

function HeroInfoCard({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
        {icon}
      </div>
      <p className="text-xs font-semibold text-white">{title}</p>
      <p className="mt-1 text-[11px] text-white/70">{text}</p>
    </div>
  );
}

function BenefitCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[22px] bg-white p-4 shadow-sm">
      <h3 className="text-sm font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-gray-500">{text}</p>
    </div>
  );
}