import { NextResponse } from "next/server";

type TelegramOrderItem = {
  name: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
};

type TelegramPayload = {
  orderId?: string;
  fullName?: string;
  phone?: string;
  address?: string;
  note?: string;
  total?: number;
  items?: TelegramOrderItem[];
};

function formatPrice(price: number) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TelegramPayload;

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      return NextResponse.json(
        { success: false, error: "Telegram env topilmadi" },
        { status: 500 }
      );
    }

    const itemsText =
      body.items && body.items.length > 0
        ? body.items
            .map((item, index) => {
              const size = item.selectedSize ? ` | O‘lcham: ${item.selectedSize}` : "";
              const color = item.selectedColor ? ` | Rang: ${item.selectedColor}` : "";
              return `${index + 1}) ${item.name} — ${item.quantity} ta${size}${color}`;
            })
            .join("\n")
        : "Mahsulotlar yo‘q";

    const text =
      `🛒 Yangi buyurtma!\n\n` +
      `🆔 Buyurtma: ${body.orderId ?? "-"}\n` +
      `👤 Ism: ${body.fullName ?? "-"}\n` +
      `📞 Telefon: ${body.phone ?? "-"}\n` +
      `📍 Manzil: ${body.address ?? "-"}\n` +
      `📝 Izoh: ${body.note?.trim() ? body.note : "-"}\n` +
      `💰 Jami: ${typeof body.total === "number" ? formatPrice(body.total) : "-"}\n\n` +
      `📦 Mahsulotlar:\n${itemsText}`;

    const telegramRes = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    );

    const telegramData = await telegramRes.json();

    if (!telegramRes.ok) {
      return NextResponse.json(
        { success: false, error: telegramData },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, result: telegramData });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server xatoligi" },
      { status: 500 }
    );
  }
}