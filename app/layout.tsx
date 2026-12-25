import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import { Header } from "@/components/dashboard/header"
import { BottomNav } from "@/components/dashboard/bottom-nav"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Chủ nhật xanh • Tình nguyện sinh viên",
    template: "%s • Chủ nhật xanh",
  },
  description: "Khám phá hoạt động tình nguyện, điểm danh và theo dõi Điểm xanh của bạn.",
  icons: { icon: "/green-sunday.svg" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">
        <a className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4" href="#noi-dung">
          Đến nội dung
        </a>
        <Header />
        <main id="noi-dung" className="page-width page-main">{children}</main>
        <BottomNav />
        <Toaster position="top-center" richColors closeButton />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
