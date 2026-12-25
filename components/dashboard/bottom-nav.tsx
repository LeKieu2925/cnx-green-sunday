"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChartNoAxesCombined, CalendarDays, House, LayoutDashboard, QrCode, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const routes = [
  { icon: House, label: "Trang chủ", href: "/" },
  { icon: CalendarDays, label: "Hoạt động", href: "/hoat-dong" },
  { icon: QrCode, label: "QR Check-in", href: "/qr-checkin" },
  { icon: ChartNoAxesCombined, label: "Thống kê", href: "/thong-ke" },
  { icon: Users, label: "Sinh viên", href: "/sinh-vien" },
]

export function Navigation({ mobile = false }: { mobile?: boolean }) {
  const path = usePathname()
  const admin = { icon: LayoutDashboard, label: "Quản trị", href: "/admin" }

  return (
    <nav aria-label="Điều hướng chính" className={mobile ? "mobile-nav lg:hidden" : "hidden h-full items-center gap-1 lg:flex xl:gap-3"}>
      {routes.map(route => {
        const item = path === "/admin" && route.href === "/" ? admin : route
        const featured = mobile && item.href === "/qr-checkin"
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={path === item.href ? "page" : undefined}
            className={cn("nav-item", featured && "nav-qr")}
          >
            <span><item.icon size={mobile ? 21 : 18} strokeWidth={2} aria-hidden="true" /></span>
            {featured ? "Check-in" : item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function BottomNav() {
  return <Navigation mobile />
}
