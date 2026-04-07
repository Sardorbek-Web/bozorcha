import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

function validateTelegramInitData(initData: string, botToken: string) {
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");

  if (!hash) {
    return { ok: false, error: "hash topilmadi" };
  }

  const authDate = Number(params.get("auth_date") || 0);
  const now = Math.floor(Date.now() / 1000);

  // 1 kunlik oynada qabul qilamiz
  if (!authDate || now - authDate > 60 * 60 * 24) {
    return { ok: false, error: "auth_date eskirgan" };
  }

  const dataCheckString = [...params.entries()]
    .filter(([key]) => key !== "hash")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secretKey = crypto
    .createHmac("sha256", "WebAppData")
    .update(botToken)
    .digest();

  const expectedHash = crypto
    .createHmac("sha256", secretKey)
    .update(dataCheckString)
    .digest("hex");

  if (expectedHash !== hash) {
    return { ok: false, error: "hash noto‘g‘ri" };
  }

  return { ok: true };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const initData = String(body.initData || "");
    const botToken = process.env.TELEGRAM_BOT_TOKEN;

    if (!botToken) {
      return NextResponse.json(
        { success: false, error: "TELEGRAM_BOT_TOKEN topilmadi" },
        { status: 500 }
      );
    }

    const check = validateTelegramInitData(initData, botToken);
    if (!check.ok) {
      return NextResponse.json(
        { success: false, error: check.error },
        { status: 401 }
      );
    }

    const telegramId = String(body.telegramId || "");
    const fullName = String(body.fullName || "");
    const username = String(body.username || "");
    const photoUrl = String(body.photoUrl || "");

    if (!telegramId) {
      return NextResponse.json(
        { success: false, error: "telegramId topilmadi" },
        { status: 400 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data: existing } = await supabase
      .from("profiles")
      .select("*")
      .eq("telegram_id", telegramId)
      .maybeSingle();

    if (!existing) {
      const { error } = await supabase.from("profiles").insert([
        {
          telegram_id: telegramId,
          full_name: fullName,
          username,
          role: "user",
        },
      ]);

      if (error) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: 500 }
        );
      }
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("telegram_id", telegramId)
      .single();

    if (profileError) {
      return NextResponse.json(
        { success: false, error: profileError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      profile,
      user: {
        telegramId,
        fullName,
        username,
        photoUrl,
        role: profile?.role || "user",
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Server xatosi" },
      { status: 500 }
    );
  }
}