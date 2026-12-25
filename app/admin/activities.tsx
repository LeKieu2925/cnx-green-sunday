"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronDown, Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { StudentRanking } from "@/components/dashboard/student-ranking"
import { useDemoList } from "@/hooks/use-demo-list"
import { type Activity, formatDay, statuses } from "@/lib/activities"
import { students } from "@/lib/students"
import { cn } from "@/lib/utils"

type Recent = Pick<Activity, "id" | "title" | "date" | "image" | "status"> & { creator: string }

const recent: Recent[] = [
  { id: "forest", title: "Trồng cây gây rừng", status: "ongoing", creator: "Quản trị", date: "2026-05-04", image: "planting" },
  { id: "recycling", title: "Ngày tái chế xanh", status: "completed", creator: "Đội Truyền thông", date: "2026-05-01", image: "recycle" },
  { id: "plastic", title: "Workshop giảm rác thải nhựa", status: "upcoming", creator: "Quản trị", date: "2026-04-28", image: "workshop" },
  { id: "garden", title: "Góc xanh cộng đồng", status: "cancelled", creator: "Quản trị", date: "2026-04-22", image: "flowers" },
]

const statusColors = {
  upcoming: "bg-blue-50 text-blue-700",
  completed: "bg-slate-100 text-slate-600",
  ongoing: "bg-secondary text-secondary-foreground",
  cancelled: "bg-red-50 text-red-700",
}

export function CreateActivity() {
  const [open, setOpen] = useState(false)
  const [items, save] = useDemoList<Activity>("activities", [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (field: string) => String(form.get(field) ?? "").trim()
    if (!value("title") || !value("location")) return toast.error("Hãy nhập tên và địa điểm hoạt động.")
    if (value("start") >= value("end")) return toast.error("Giờ kết thúc phải sau giờ bắt đầu.")
    const activity: Activity = {
      id: crypto.randomUUID(), title: value("title"), location: value("location"),
      count: 0, capacity: Number(value("capacity")), status: "upcoming",
      time: `${value("start")} – ${value("end")}`, date: value("date"),
      image: value("image"), tags: ["Môi trường", "Tình nguyện"],
      description: value("description") || "Hãy đến trước 15 phút để điểm danh và nhận nhiệm vụ.",
    }
    if (save([activity, ...items])) {
      setOpen(false)
      toast.success("Đã thêm hoạt động trên trình duyệt này")
    }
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
              <option value="planting">Trồng cây</option>
              <option value="river">Dọn rác ven sông</option>
              <option value="beach">Làm sạch biển</option>
              <option value="workshop">Workshop sáng tạo</option>
              <option value="recycle">Phân loại rác</option>
              <option value="flowers">Trồng hoa</option>
            </select>
          </label>
          <label className="form-label col-span-2">Mô tả<textarea className="field h-20 py-2" name="description" maxLength={600} /></label>
          <Button className="col-span-2 h-11">Lưu hoạt động</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function RecentActivityPanels() {
  const [items] = useDemoList<Activity>("activities", [])
  const [roster] = useDemoList("students", students)
  const rows: Recent[] = [...items.map(item => ({ ...item, creator: "Mỹ Kiều" })), ...recent]

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.52fr_1fr]">
      <section className="panel px-4 pt-4 pb-2 sm:px-6 sm:pt-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1">
          <h2 className="panel-title">Hoạt động gần đây</h2>
          <Link href="/hoat-dong" className="text-link">Xem tất cả <ArrowRight size={15} /></Link>
        </div>
        <div className="divide-y">
          {rows.slice(0, 4).map(item => (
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
              <p className="mb-3 rounded-xl bg-muted p-3 text-sm">Người tạo · {item.creator}</p>
            </details>
          ))}
        </div>
      </section>
      <StudentRanking students={roster} compact />
    </div>
  )
}
