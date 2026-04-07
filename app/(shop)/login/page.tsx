"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "../../../store/use-auth-store";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    const ok = login(phone, password);

    if (ok) {
      router.push("/profile");
    } else {
      alert("Noto‘g‘ri login yoki parol");
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-[24px] shadow-sm">
        <h1 className="text-xl font-bold mb-4">Kirish</h1>

        <div className="space-y-3">
          <input
            placeholder="Telefon"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-[#f5f5f7] p-3 rounded-xl"
          />

          <input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#f5f5f7] p-3 rounded-xl"
          />
        </div>

        <button
          onClick={handleLogin}
          className="mt-4 w-full bg-black text-white py-3 rounded-xl"
        >
          Kirish
        </button>

        <Link href="/register" className="block mt-3 text-sm text-center">
          Ro‘yxatdan o‘tish
        </Link>
      </div>
    </main>
  );
}