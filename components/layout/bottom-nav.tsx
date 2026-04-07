"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Grid2x2,
  ShoppingCart,
  Heart,
  User,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Bosh sahifa", icon: Home },
  { href: "/catalog", label: "Katalog", icon: Grid2x2 },
  { href: "/cart", label: "Savat", icon: ShoppingCart },
  { href: "/favorites", label: "Sevimli", icon: Heart },
  { href: "/profile", label: "Profil", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-md border-t border-black/5 bg-white/95 backdrop-blur">
      <nav className="grid grid-cols-5 px-2 pb-4 pt-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-2xl transition ${
                  isActive ? "bg-black text-white" : "bg-transparent text-gray-500"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <span
                className={`text-[11px] font-medium ${
                  isActive ? "text-black" : "text-gray-500"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}