"use client"

import { useState, useTransition, type FormEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronDown, Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { StudentRanking } from "@/components/dashboard/student-ranking"
import { photos } from "@/lib/photos"
import { createActivity } from "./actions"
import { type Activity, formatDay, statuses } from "@/lib/activities"
import type { Student } from "@/lib/students"
import { cn } from "@/lib/utils"

const statusColors = {
  upcoming: "bg-blue-50 text-blue-700",
  completed: "bg-slate-100 text-slate-600",
  ongoing: "bg-secondary text-secondary-foreground",
  cancelled: "bg-red-50 text-red-700",
}

export function CreateActivity() {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    startTransition(async () => {
      const error = await createActivity(form)
      if (error) return void toast.error(error)
      setOpen(false)
      toast.success("Đã thêm hoạt động trên trình duyệt này")
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button className="h-11 font-bold"><Plus />Tạo hoạt động</Button></DialogTrigger>
      <DialogContent>
        <DialogTitle>Tạo hoạt động</DialogTitle>
        <DialogDescription>Hoạt động mới sẽ xuất hiện trên trang chủ và danh sách hoạt động của trình duyệt này.</DialogDescription>
        <form onSubmit={submit} className="grid grid-cols-2 gap-4">
          <label className="form-label col-span-2">Tên hoạt động<input className="field" name="title" required maxLength={85} /></label>
          <label className="form-label col-span-2">Địa điểm<input className="field" name="location" required maxLength={60} /></label>
          <label className="form-label col-span-2 sm:col-span-1">Ngày tổ chức<input className="field" type="date" name="date" required /></label>
          <label className="form-label col-span-2 sm:col-span-1">Số chỗ<input className="field" type="number" name="capacity" required min={1} max={9999} defaultValue={50} /></label>
          <label className="form-label">Bắt đầu<input className="field" type="time" name="start" required defaultValue="08:00" /></label>
          <label className="form-label">Kết thúc<input className="field" type="time" name="end" required defaultValue="10:00" /></label>
          <label className="form-label col-span-2">Ảnh minh họa
            <select className="field" name="image">
              {Object.entries(photos).map(([value, photo]) => <option key={value} value={value}>{photo.label}</option>)}
            </select>
          </label>
          <label className="form-label col-span-2">Mô tả<textarea className="field h-20 py-2" name="description" maxLength={600} /></label>
          <Button disabled={pending} className="col-span-2 h-11">Lưu hoạt động</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function RecentActivityPanels({ items, roster }: { items: Activity[]; roster: Student[] }) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.52fr_1fr]">
      <section className="panel px-4 pt-4 pb-2 sm:px-6 sm:pt-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1">
          <h2 className="panel-title">Hoạt động gần đây</h2>
          <Link href="/hoat-dong" className="text-link">Xem tất cả <ArrowRight size={15} /></Link>
        </div>
        <div className="divide-y">
          {items.slice(0, 4).map(item => (
            <details key={item.id} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-3.5 [&::-webkit-details-marker]:hidden">
                <Image width={56} height={40} alt="" src={`/images/${item.image}.webp`} className="h-10 w-14 rounded-lg object-cover" />
                <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold wrap-anywhere">{item.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDay(item.date)}</p>
                  </div>
                  <span className={cn("tag shrink-0", statusColors[item.status])}>{statuses[item.status]}</span>
                </div>
                <ChevronDown size={16} className="text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="mb-3 rounded-xl bg-muted p-3 text-sm">{item.location} · {item.count}/{item.capacity} tham gia</p>
            </details>
          ))}
        </div>
      </section>
      <StudentRanking students={roster} compact />
    </div>
  )
}
