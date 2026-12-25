import Image from "next/image"
import Link from "next/link"
import { CalendarCheck, Clock3, MapPin, Users } from "lucide-react"
import { PhotoCredit } from "@/components/dashboard/photo-credit"
import { PersonalCode } from "@/components/dashboard/qr-section"
import { getCatalog } from "@/lib/demo-data"
import { formatDay } from "@/lib/activities"
import { faculty, university } from "@/lib/school"
import { Scanner } from "./scanner"

export const metadata = { title: "Điểm danh" }

export default async function QRCheckinPage() {
  const { role, items } = await getCatalog()
  const activity = items.find(item => item.status === "ongoing")
  const admin = role === "admin"
  return (
    <>
      <h1 className="page-title mb-1">{admin ? "Điểm danh sinh viên" : "Mã QR của tôi"}</h1>
      <p className="mb-6 text-sm text-muted-foreground">{faculty} · {university}</p>
      <div className="grid items-start gap-5 md:grid-cols-[0.9fr_1.1fr]">
        {admin ? <Scanner /> : <PersonalCode />}
        {activity && (
          <section className="panel overflow-hidden">
            <div className="relative aspect-[2.25]">
              <Image alt="" src={`/images/${activity.image}.webp`} fill loading="eager" className="object-cover" sizes="(max-width: 768px) 100vw, 640px" />
              <PhotoCredit image={activity.image} overlay />
            </div>
            <div className="p-5 sm:p-6">
              <span className="tag"><span className="size-2 rounded-full bg-primary" />Đang diễn ra · Lịch mẫu</span>
              <h2 className="mt-3 mb-4 text-xl font-extrabold">{activity.title}</h2>
              <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#355848] [&>p]:flex [&>p]:items-center [&>p]:gap-2 [&_svg]:size-4 [&_svg]:shrink-0">
                <p className="w-full"><MapPin />{activity.location}</p>
                <p><Clock3 />{activity.time} · {formatDay(activity.date)}</p>
                <p><Users />{activity.count}/{activity.capacity} tham gia</p>
              </div>
              {!admin && <Link href="/hoat-dong?loc=registered" className="text-link mt-3"><CalendarCheck size={17} />Xem lịch của tôi</Link>}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
