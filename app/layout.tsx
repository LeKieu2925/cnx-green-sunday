import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import { Header } from "@/components/dashboard/header"
import { BottomNav } from "@/components/dashboard/bottom-nav"
import { SessionSync } from "@/components/session-sync"
import { getRole } from "@/lib/session"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Chủ nhật xanh • Trường Đại học Bạc Liêu",
    template: "%s • Chủ nhật xanh",
  },
  description: "Khám phá hoạt động tình nguyện, điểm danh và theo dõi Điểm xanh của bạn.",
  icons: { icon: "/green-sunday.svg" },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const role = await getRole()
  return (
    <html lang="vi">
      <body className="font-sans antialiased">
        <SessionSync role={role} />
        <a className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4" href="#noi-dung">
          Đến nội dung
        </a>
        {role && <Header key={role} role={role} />}
        <main id="noi-dung" className={role ? "page-width page-main" : undefined}>{children}</main>
        {role && <BottomNav role={role} />}
        <Toaster position="top-center" richColors closeButton />
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
