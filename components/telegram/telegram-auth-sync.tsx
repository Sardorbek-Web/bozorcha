"use client";

import { useEffect } from "react";
import { useAuthStore } from "../../store/use-auth-store";
import type { TelegramWebAppUser } from "../../types/telegram";

export default function TelegramAuthSync() {
  const loginWithTelegram = useAuthStore((state) => state.loginWithTelegram);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    if (!webApp) return;

    webApp.ready();
    webApp.expand();

    const tgUser = webApp.initDataUnsafe?.user as TelegramWebAppUser | undefined;
    if (!tgUser?.id || !webApp.initData) return;

    const fullName = [tgUser.first_name, tgUser.last_name]
      .filter(Boolean)
      .join(" ")
      .trim();

    fetch("/api/telegram-auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        telegramId: String(tgUser.id),
        fullName,
        username: tgUser.username || "",
        photoUrl: tgUser.photo_url || "",
        initData: webApp.initData,
      }),
    })
      .then((res) => res.json())
      .then((json) => {
        if (!json.success) return;

        loginWithTelegram({
          telegramId: json.user.telegramId,
          fullName: json.user.fullName,
          username: json.user.username,
          photoUrl: json.user.photoUrl,
          role: json.user.role || "user",
        });
      })
      .catch(() => {});
  }, [loginWithTelegram]);

  return null;
}