import Link from "next/link";
import {
  ShoppingBag,
  ShieldCheck,
  Truck,
  CreditCard,
  MapPin,
  Shirt,
  Footprints,
  Watch,
  Headphones,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] pb-28">
      <section className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pt-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-500">Telegram shop</p>
            <h1 className="text-2xl font-bold text-gray-900">Bozorcha</h1>
          </div>

          <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
            Online do‘kon
          </div>
        </div>

        <div className="mb-5 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-black p-5 text-white shadow-lg">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <ShoppingBag className="h-6 w-6" />
            </div>

            <div>
              <h2 className="text-lg font-bold">BOZORCHA SHOP</h2>
              <p className="text-sm text-white/70">
                Kiyim, oyoq kiyim, aksesuar va elektronika
              </p>
            </div>
          </div>

          <div className="space-y-3 rounded-3xl bg-white/10 p-4 backdrop-blur-sm">
            <InfoRow
              icon={<ShieldCheck className="h-4 w-4" />}
              text="Premium sifatli mahsulotlar"
            />
            <InfoRow
              icon={<Truck className="h-4 w-4" />}
              text="Yetkazib berish: 1–3 kun"
            />
            <InfoRow
              icon={<CreditCard className="h-4 w-4" />}
              text="To‘lov: karta o‘tkazma orqali"
            />
            <InfoRow
              icon={<MapPin className="h-4 w-4" />}
              text="O‘zbekiston bo‘ylab yetkazib beriladi"
            />
          </div>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-3">
          <MiniCard
            title="Kiyimlar"
            subtitle="XS, S, M, L, XL"
            icon={<Shirt className="h-6 w-6" />}
          />
          <MiniCard
            title="Oyoq kiyim"
            subtitle="39, 40, 41, 42, 43"
            icon={<Footprints className="h-6 w-6" />}
          />
          <MiniCard
            title="Aksesuarlar"
            subtitle="Sumka, soat, ko‘zoynak"
            icon={<Watch className="h-6 w-6" />}
          />
          <MiniCard
            title="Elektronika"
            subtitle="Quloqchin, gadjetlar"
            icon={<Headphones className="h-6 w-6" />}
          />
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-4 shadow-sm">
          <h3 className="mb-2 text-sm font-bold text-gray-900">Qanday ishlaydi?</h3>

          <div className="space-y-2 text-sm text-gray-600">
            <p>1. Do‘konni oching</p>
            <p>2. Kerakli mahsulotni tanlang</p>
            <p>3. Savatga qo‘shib buyurtma bering</p>
            <p>4. To‘lov qilib chek yuklang</p>
            <p>5. Operator tasdiqlaydi</p>
          </div>
        </div>

        <div className="mb-6 rounded-[24px] bg-white p-4 shadow-sm">
          <h3 className="mb-3 text-sm font-bold text-gray-900">Afzalliklar</h3>

          <div className="grid grid-cols-2 gap-3">
            <FeatureBox title="Tez buyurtma" desc="Bir necha bosishda" />
            <FeatureBox title="Qulay to‘lov" desc="Karta o‘tkazma" />
            <FeatureBox title="Ishonchli" desc="Operator tasdiqlaydi" />
            <FeatureBox title="Mobil qulay" desc="Telefon uchun mos" />
          </div>
        </div>

        <div className="mb-6">
          <Link
            href="/catalog"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-black px-4 py-4 text-base font-semibold text-white shadow-lg transition active:scale-[0.98]"
          >
            <ShoppingBag className="h-5 w-5" />
            Do‘konni ochish
          </Link>
        </div>
      </section>
    </main>
  );
}

function InfoRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-white">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
        {icon}
      </div>
      <span>{text}</span>
    </div>
  );
}

function MiniCard({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-[22px] bg-white p-4 shadow-sm">
      <div className="mb-3 text-gray-700">{icon}</div>
      <h3 className="text-sm font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-gray-500">{subtitle}</p>
    </div>
  );
}

function FeatureBox({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl bg-[#f5f5f7] p-3">
      <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
      <p className="mt-1 text-xs text-gray-500">{desc}</p>
    </div>
  );
}