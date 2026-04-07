"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronRight,
  Heart,
  LogOut,
  MapPin,
  PackagePlus,
  Settings,
  Shield,
  User,
} from "lucide-react";
import { useAuthStore } from "../../../store/use-auth-store";
import { useNotificationStore } from "../../../store/use-notification-store";
import { useFavoriteStore } from "../../../store/use-favorite-store";
import { useHydrated } from "../../../store/use-hydrated";

export default function ProfilePage() {
  const hydrated = useHydrated();

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const unreadCount = useNotificationStore((state) => state.unreadCount());
  const favoriteCount = useFavoriteStore((state) => state.items.length);

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Yuklanmoqda...</p>
          </div>
        </section>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] pb-28">
        <section className="mx-auto w-full max-w-md px-4 pt-6">
          <div className="mb-4">
            <p className="text-xs text-gray-500">Bozorcha</p>
            <h1 className="text-2xl font-bold text-gray-900">Profil</h1>
          </div>

          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Kirish kerak</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Profilni ko‘rish uchun avval tizimga kiring.
            </p>

            <div className="mt-4">
              <Link
                href="/login"
                className="inline-flex rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white"
              >
                Login
              </Link>
            </div>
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
          <h1 className="text-2xl font-bold text-gray-900">Profil</h1>
        </div>

        <div className="mb-4 rounded-[24px] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-lg font-semibold text-white">
              {user.role === "admin" ? "A" : "B"}
            </div>

            <div>
              <h2 className="text-base font-bold text-gray-900">
                {user.fullName || (user.role === "admin" ? "Admin panel" : "Bozorcha mijoz")}
              </h2>
              <p className="text-sm text-gray-500">
                {user.username ? `@${user.username}` : user.phone || "Telegram foydalanuvchi"}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <MenuLink
            href="/notifications"
            icon={<Bell className="h-5 w-5" />}
            title="Bildirishnomalar"
            rightText={unreadCount > 0 ? String(unreadCount) : ""}
          />

          <MenuLink
            href="/favorites"
            icon={<Heart className="h-5 w-5" />}
            title="Sevimlilar"
            rightText={favoriteCount > 0 ? String(favoriteCount) : ""}
          />

          {user.role === "admin" ? (
            <>
              <MenuLink
                href="/profile/add-product"
                icon={<PackagePlus className="h-5 w-5" />}
                title="Mahsulot qo‘shish"
              />

              <MenuLink
                href="/admin"
                icon={<Shield className="h-5 w-5" />}
                title="Admin panel"
              />
            </>
          ) : null}

          <MenuRow
            icon={<User className="h-5 w-5" />}
            title="Shaxsiy ma’lumotlar"
          />

          <MenuRow
            icon={<MapPin className="h-5 w-5" />}
            title="Manzillarim"
          />

          <MenuRow
            icon={<Settings className="h-5 w-5" />}
            title="Sozlamalar"
          />

          <button
            onClick={logout}
            className="flex w-full items-center justify-between rounded-[24px] bg-white p-4 text-left shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="text-gray-700">
                <LogOut className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-gray-900">Chiqish</span>
            </div>

            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </section>
    </main>
  );
}

function MenuLink({
  href,
  icon,
  title,
  rightText,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  rightText?: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-[24px] bg-white p-4 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div className="text-gray-700">{icon}</div>
        <span className="text-sm font-medium text-gray-900">{title}</span>
      </div>

      <div className="flex items-center gap-2">
        {rightText ? (
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-black px-2 text-xs font-semibold text-white">
            {rightText}
          </span>
        ) : null}
        <ChevronRight className="h-4 w-4 text-gray-400" />
      </div>
    </Link>
  );
}

function MenuRow({
  icon,
  title,
}: {
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-[24px] bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="text-gray-700">{icon}</div>
        <span className="text-sm font-medium text-gray-900">{title}</span>
      </div>

      <ChevronRight className="h-4 w-4 text-gray-400" />
    </div>
  );
}