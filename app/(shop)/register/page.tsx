"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../../store/use-auth-store";

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((s) => s.register);

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  function handleRegister() {
    register(phone, password);
    router.push("/profile");
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-[24px] shadow-sm">
        <h1 className="text-xl font-bold mb-4">Ro‘yxatdan o‘tish</h1>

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
          onClick={handleRegister}
          className="mt-4 w-full bg-black text-white py-3 rounded-xl"
        >
          Ro‘yxatdan o‘tish
        </button>
      </div>
    </main>
  );
}