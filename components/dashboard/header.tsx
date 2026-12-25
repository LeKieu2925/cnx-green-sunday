"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { logout } from "@/app/auth"
import { faculty, homeFor, profile, university, type Role } from "@/lib/school"
import { Bell, CalendarCheck, CheckCheck, ChevronDown, LogOut, CalendarDays, QrCode, ScanLine } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Navigation } from "./bottom-nav"

function Notifications({ role }: { role: Role }) {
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
          role === "admin"
            ? { icon: ScanLine, text: "Mở máy quét điểm danh tại trường.", href: "/qr-checkin" }
            : { icon: CalendarDays, text: "Xem các hoạt động đã đăng ký.", href: "/hoat-dong?loc=registered" },
        ].map(item => (
          <Link key={item.href} href={item.href} className="menu-item" onClick={() => { setRead(true); setOpen(false) }}>
            <item.icon className="text-primary" />{item.text}
          </Link>
        ))}
      </PopoverContent>
    </Popover>
  )
}

function Profile({ role }: { role: Role }) {
  const [open, setOpen] = useState(false)
  const admin = role === "admin"
  const name = admin ? "Quản trị khoa" : profile.name
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="group flex items-center gap-2.5 rounded-full">
        <span className="sr-only">Tài khoản của tôi</span>
        <span className="grid size-9 place-items-center rounded-full bg-secondary text-sm font-extrabold text-primary sm:size-10">{admin ? "QT" : "MK"}</span>
        <span className="hidden text-left text-sm font-bold whitespace-nowrap sm:block lg:max-xl:hidden">
          {name}
          <span className="mt-0.5 block text-xs font-medium text-muted-foreground">{admin ? "Quản trị viên" : "Sinh viên"}</span>
        </span>
        <ChevronDown size={16} className="hidden transition-transform group-data-[state=open]:rotate-180 sm:block" />
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={14} className="w-[min(90vw,305px)] rounded-2xl p-2">
        <div className="mb-1 border-b px-3 py-2.5">
          <p className="text-sm font-bold">{name}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {admin ? "Quản trị viên" : profile.mssv + " · " + profile.cohort}<br />
            {faculty}<br />{university}
          </p>
        </div>
        {admin ? (
          <Link className="menu-item" href="/qr-checkin" onClick={() => setOpen(false)}><ScanLine />Quét mã điểm danh</Link>
        ) : (
          <>
            <Link className="menu-item" href="/qr-checkin" onClick={() => setOpen(false)}><QrCode />Mã QR cá nhân</Link>
            <Link className="menu-item" href="/hoat-dong?loc=registered" onClick={() => setOpen(false)}><CalendarCheck />Lịch của tôi</Link>
          </>
        )}
        <form action={logout} className="mt-1 border-t pt-1">
          <button className="menu-item w-full text-destructive hover:bg-red-50"><LogOut />Đăng xuất</button>
        </form>
      </PopoverContent>
    </Popover>
  )
}

export function Header({ role }: { role: Role }) {
  return (
    <header className="sticky top-0 z-30 border-b bg-white">
      <div className="page-width flex h-16 items-center justify-between lg:h-[76px]">
        <Link href={homeFor(role)} className="flex items-center gap-2 text-lg font-extrabold tracking-tight whitespace-nowrap text-[#113f30] sm:text-[21px]">
          <Image src="/green-sunday.svg" width={42} height={42} alt="" className="size-9 sm:size-[42px]" />
          <span>Chủ nhật <span className="text-primary">xanh</span></span>
        </Link>
        <Navigation role={role} />
        <div className="flex items-center gap-2 sm:gap-4">
          <Notifications role={role} />
          <span className="hidden h-8 w-px bg-border sm:block" />
          <Profile role={role} />
        </div>
      </div>
    </header>
  )
}
