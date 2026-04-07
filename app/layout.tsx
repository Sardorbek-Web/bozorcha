import "./globals.css";
import Script from "next/script";
import BottomNav from "../components/layout/bottom-nav";
import TelegramAuthSync from "../components/telegram/telegram-auth-sync";

export const metadata = {
  title: "Bozorcha",
  description: "Telegram uslubidagi mobil market",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-[#f5f5f7] text-[#111827]"
      >
        <Script
          src="https://telegram.org/js/telegram-web-app.js?62"
          strategy="afterInteractive"
        />
        <TelegramAuthSync />
        <div className="mx-auto min-h-screen w-full max-w-md bg-[#f5f5f7]">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}