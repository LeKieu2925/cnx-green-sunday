"use client"

import Link from "next/link"
import type { Role } from "@/lib/school"
import { usePathname, useSearchParams } from "next/navigation"
import { Bookmark, CalendarCheck, ScanLine, ChartNoAxesCombined, CalendarDays, House, LayoutDashboard, QrCode, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const catalog = { icon: CalendarDays, label: "Hoạt động", href: "/hoat-dong" }
const routes = {
  student: [
    { icon: House, label: "Trang chủ", href: "/" },
    catalog,
    { icon: QrCode, label: "Mã QR", href: "/qr-checkin" },
    { icon: CalendarCheck, label: "Lịch của tôi", href: "/hoat-dong?loc=registered" },
    { icon: Bookmark, label: "Đã lưu", href: "/hoat-dong?loc=saved" },
  ],
  admin: [
    { icon: LayoutDashboard, label: "Quản trị", href: "/admin" },
    catalog,
    { icon: ScanLine, label: "Quét QR", href: "/qr-checkin" },
    { icon: ChartNoAxesCombined, label: "Thống kê", href: "/thong-ke" },
    { icon: Users, label: "Sinh viên", href: "/sinh-vien" },
  ],
}

export function Navigation({ role, mobile = false }: { role: Role; mobile?: boolean }) {
  const path = usePathname()
  const filter = useSearchParams().get("loc")
  const current = path === catalog.href && role === "student" && (filter === "saved" || filter === "registered")
    ? path + "?loc=" + filter : path

  return (
    <nav aria-label="Điều hướng chính" className={mobile ? "mobile-nav lg:hidden" : "hidden h-full items-center gap-1 lg:flex xl:gap-3"}>
      {routes[role].map(item => {
        const featured = mobile && item.href === "/qr-checkin"
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current === item.href ? "page" : undefined}
            className={cn("nav-item", featured && "nav-qr")}
          >
            <span><item.icon size={mobile ? 21 : 18} strokeWidth={2} aria-hidden="true" /></span>
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function BottomNav({ role }: { role: Role }) {
  return <Navigation mobile role={role} />
}
