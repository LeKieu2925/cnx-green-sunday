"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, CalendarCheck, CheckCheck, ChevronDown, House, LayoutDashboard, Leaf, QrCode } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Navigation } from "./bottom-nav"

function Notifications() {
  const [open, setOpen] = useState(false)
  const [read, setRead] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger aria-label={read ? "Thông báo" : "Thông báo chưa đọc"} className="relative grid size-11 place-items-center rounded-full hover:bg-muted">
        <Bell size={21} />
        {!read && <span className="absolute top-2 right-2.5 size-2.5 rounded-full border-2 border-white bg-[#f66b49]" />}
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={12} className="w-[min(90vw,340px)] rounded-2xl p-2">
        <div className="flex items-center justify-between p-3">
          <h2 className="font-bold">Thông báo</h2>
          {!read && <button className="inline-flex items-center gap-1 text-xs font-semibold text-primary" onClick={() => setRead(true)}><CheckCheck size={16} /> Đánh dấu đã đọc</button>}
        </div>
        {[
          { icon: CalendarCheck, text: "Các hoạt động mới đã mở đăng ký.", href: "/hoat-dong" },
          { icon: Leaf, text: "Bạn đã tích lũy thêm 120 Điểm xanh.", href: "/" },
        ].map(item => (
          <Link key={item.href} href={item.href} className="menu-item" onClick={() => { setRead(true); setOpen(false) }}>
            <item.icon className="text-primary" />{item.text}
          </Link>
        ))}
      </PopoverContent>
    </Popover>
  )
}

function Profile() {
  const [open, setOpen] = useState(false)
  const admin = usePathname() === "/admin"
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="group flex items-center gap-2.5 rounded-full">
        <span className="sr-only">Tài khoản của tôi</span>
        <Image src="/images/profile.webp" alt="" width={40} height={40} className="size-9 rounded-full object-cover sm:size-10" />
        <span className="hidden text-left text-sm font-bold whitespace-nowrap sm:block lg:max-xl:hidden">
          Mỹ Kiều
          <span className="mt-0.5 block text-xs font-medium text-muted-foreground">{admin ? "Quản trị viên" : "Sinh viên"}</span>
        </span>
        <ChevronDown size={16} className="hidden transition-transform group-data-[state=open]:rotate-180 sm:block" />
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={14} className="w-60 rounded-2xl p-2" onClick={() => setOpen(false)}>
        <div className="mb-1 border-b px-3 py-2.5">
          <p className="text-sm font-bold">Mỹ Kiều</p>
          <p className="mt-1 text-xs text-muted-foreground">20201234 · CNTT K62</p>
        </div>
        <Link className="menu-item" href="/qr-checkin"><QrCode />Mã QR cá nhân</Link>
        <Link className="menu-item" href="/hoat-dong?loc=registered"><CalendarCheck />Lịch của tôi</Link>
        {admin
          ? <Link className="menu-item" href="/"><House />Về trang chủ</Link>
          : <Link className="menu-item" href="/admin"><LayoutDashboard />Trang quản trị</Link>}
      </PopoverContent>
    </Popover>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-white">
      <div className="page-width flex h-16 items-center justify-between lg:h-[76px]">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight whitespace-nowrap text-[#113f30] sm:text-[21px]">
          <Image src="/green-sunday.svg" width={42} height={42} alt="" className="size-9 sm:size-[42px]" />
          <span>Chủ nhật <span className="text-primary">xanh</span></span>
        </Link>
        <Navigation />
        <div className="flex items-center gap-2 sm:gap-4">
          <Notifications />
          <span className="hidden h-8 w-px bg-border sm:block" />
          <Profile />
        </div>
      </div>
    </header>
  )
}
