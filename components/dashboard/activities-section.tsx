"use client"

import { useState, useTransition } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Bookmark, CalendarCheck, Check, Clock3, MapPin, QrCode, Users } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import { normalizeSearch, NoResults, SearchField } from "./search"
import { useDemoList } from "@/hooks/use-demo-list"
import { useRouter } from "next/navigation"
import { setRegistration } from "@/app/hoat-dong/actions"
import { profile, region, type Role } from "@/lib/school"
import { PhotoCredit } from "./photo-credit"
import { formatDay, statuses, type Activity } from "@/lib/activities"

const filters = [
  { id: "all", label: "Tất cả" },
  { id: "upcoming", label: "Sắp diễn ra" },
  { id: "completed", label: "Đã diễn ra" },
  { id: "environment", label: "Môi trường" },
  { id: "volunteer", label: "Tình nguyện" },
  { id: "saved", label: "Đã lưu", icon: Bookmark },
  { id: "registered", label: "Đã đăng ký", icon: CalendarCheck },
]

function ActivityCard({ student, pending, activity, saved, registered, eager, onSave, onRegister }: {
  student: boolean
  pending: boolean
  activity: Activity
  eager: boolean
  saved: boolean
  registered: boolean
  onSave: () => void
  onRegister: () => void
}) {
  const [confirmCancel, setConfirmCancel] = useState(false)
  const { title, image, date, time, location, count, capacity, status } = activity
  const participants = count
  const [day, month] = formatDay(date).split("/")
  const available = status === "upcoming"
  const schedule = (
    <div className="flex flex-col items-start gap-1.5 text-[13px] font-medium text-muted-foreground [&_svg]:text-primary">
      <span className="inline-flex items-center gap-1.5"><Clock3 size={16} />{time}</span>
      <span className="inline-flex items-center gap-1.5"><MapPin className="shrink-0" size={16} />{location}</span>
    </div>
  )
  return (
    <Dialog onOpenChange={() => setConfirmCancel(false)}>
      <article className="panel group relative flex flex-col overflow-hidden rounded-[18px] wrap-anywhere transition-shadow hover:shadow-[0_7px_24px_#123b2912]">
        <div className="relative aspect-[2.13] overflow-hidden bg-muted">
          <Image src={`/images/${image}.webp`} alt="" fill loading={eager ? "eager" : "lazy"} sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
          <div className="absolute top-3.5 left-3.5 flex w-[50px] flex-col items-center rounded-xl bg-white py-2 leading-tight shadow-sm">
            <span className="text-[19px] leading-5 font-extrabold">{day}</span>
            <span className="mt-1 text-[10px] font-bold text-primary">Tháng {Number(month)}</span>
          </div>
          {student && <button
            aria-label={`Lưu hoạt động ${title}`} aria-pressed={saved} onClick={onSave}
            className="absolute top-3.5 right-3.5 z-10 grid size-10 place-items-center rounded-full bg-white/95 text-[#223d34] shadow-sm transition-colors hover:bg-secondary aria-pressed:text-primary"
          >
            <Bookmark size={19} className={saved ? "fill-current" : undefined} />
          </button>}
          {(!available || registered) && <span className="tag absolute bottom-3 left-3 bg-white">{available ? "Đã đăng ký" : statuses[status]}</span>}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="text-[17px] leading-snug font-bold tracking-tight lg:text-lg">
            <DialogTrigger className="text-left after:absolute after:inset-0 hover:text-primary focus-visible:after:ring-2 focus-visible:after:ring-primary focus-visible:after:ring-inset">
              {title}
            </DialogTrigger>
          </h3>
          {schedule}
          <div className="mt-auto flex items-center justify-between border-t pt-3.5 text-[13px] font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Users size={17} />{participants}/{capacity} tham gia</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-primary">Chi tiết <ArrowRight size={16} /></span>
          </div>
        </div>
      </article>
      <DialogContent className="grid-cols-1 gap-4 wrap-anywhere">
        <Image width={680} height={320} src={`/images/${image}.webp`} alt="" className="max-h-[26vh] w-full rounded-xl object-cover" />
        <PhotoCredit image={image} />
        <div className="flex flex-wrap gap-2">
          {activity.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
        </div>
        <DialogTitle>{title}</DialogTitle>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span>Ngày {formatDay(date)}</span>
          <span>{participants}/{capacity} tham gia</span>
        </div>
        {schedule}
        <DialogDescription className="leading-relaxed">{activity.description}</DialogDescription>
        {student && available && <p className="text-xs text-muted-foreground">Đăng ký thử được lưu trên trình duyệt này.</p>}
        {!student || !available ? <p className="tag">{statuses[status]}</p> : registered ? (
          confirmCancel ? (
            <div className="space-y-3">
              <p className="text-sm font-semibold">Bạn muốn hủy đăng ký hoạt động này?</p>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setConfirmCancel(false)}>Giữ lịch</Button>
                <Button variant="destructive" disabled={pending} onClick={() => { onRegister(); setConfirmCancel(false) }}>Xác nhận hủy</Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="tag"><Check size={16} /> Đã đăng ký</p>
              <Button variant="ghost" onClick={() => setConfirmCancel(true)}>Hủy đăng ký</Button>
              <Button asChild><Link href="/qr-checkin"><QrCode />Mở mã QR</Link></Button>
            </div>
          )
        ) : (
          <Button className="h-11" disabled={pending || participants >= capacity} onClick={onRegister}>
            {participants >= capacity ? "Đã hết chỗ" : "Đăng ký tham gia"}
          </Button>
        )}
      </DialogContent>
    </Dialog>
  )
}

type ActivitiesProps = {
  items: Activity[]
  role: Role
  registered: string[]
  catalog?: boolean
  initialFilter?: string
}

export function ActivitiesSection({ items, role, registered, catalog = false, initialFilter = "all" }: ActivitiesProps) {
  const [query, setQuery] = useState("")
  const [pending, startTransition] = useTransition()
  const router = useRouter()
  const student = role === "student"
  const [saved, save] = useDemoList<string>("saved:" + profile.mssv, [])
  const filter = initialFilter
  const setFilter = (id: string) => router.replace(id === "all" ? "/hoat-dong" : "/hoat-dong?loc=" + id, { scroll: false })
  const result = catalog ? items.filter(a => {
    if (!normalizeSearch(`${a.title} ${a.location}`).includes(normalizeSearch(query))) return false
    if (filter === "saved") return saved.includes(a.id)
    if (filter === "registered") return registered.includes(a.id)
    if (filter === "environment") return a.tags.includes("Môi trường")
    if (filter === "volunteer") return a.tags.includes("Tình nguyện")
    return filter === "all" || a.status === filter
  }) : items.filter(a => a.status === "upcoming").slice(0, 3)

  function toggle(id: string, type: "registered" | "saved") {
    if (type === "saved") {
      const exists = saved.includes(id)
      if (save(exists ? saved.filter(value => value !== id) : [...saved, id])) {
        toast.success(exists ? "Đã bỏ lưu hoạt động" : "Đã lưu hoạt động")
      }
      return
    }
    const join = !registered.includes(id)
    startTransition(async () => {
      const error = await setRegistration(id, join)
      if (error) toast.error(error)
      else toast.success(join ? "Đã thêm vào lịch trên trình duyệt này" : "Đã hủy đăng ký")
    })
  }

  return (
    <section className={catalog ? "" : "mt-7 sm:mt-9"}>
      {catalog ? (
        <>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="page-title">{filter === "registered" ? "Lịch của tôi" : filter === "saved" ? "Hoạt động đã lưu" : "Khám phá hoạt động"}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{region} · Lịch hoạt động mẫu</p>
            </div>
            <div className="sm:w-80">
              <SearchField text="Tìm hoạt động, địa điểm…" value={query} onChange={setQuery} />
            </div>
          </div>
          <div className="mt-5 mb-4 flex flex-wrap gap-2" aria-label="Lọc hoạt động" role="group">
            {filters.filter(item => student || !item.icon).map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id}
                className="flex min-h-10 items-center gap-2 rounded-full border bg-white px-3 py-2 text-[13px] font-semibold transition-colors hover:bg-secondary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white sm:px-4">
                {Icon && <Icon size={15} />}{label}
              </button>
            ))}
          </div>
          <p role="status" className="mb-4 text-sm text-muted-foreground">{result.length} hoạt động</p>
        </>
      ) : (
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="section-title">Hoạt động sắp tới</h2>
          <Link href="/hoat-dong" className="text-link">Xem tất cả <ArrowRight size={17} /></Link>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {result.map((a, index) => (
          <ActivityCard key={a.id} student={student} pending={pending} activity={a} eager={catalog && index < 3} saved={student && saved.includes(a.id)} registered={registered.includes(a.id)}
            onSave={() => toggle(a.id, "saved")} onRegister={() => toggle(a.id, "registered")} />
        ))}
      </div>
      {!result.length && <NoResults reset={() => { setFilter("all"); setQuery("") }}>Chưa có hoạt động phù hợp.</NoResults>}
    </section>
  )
}
