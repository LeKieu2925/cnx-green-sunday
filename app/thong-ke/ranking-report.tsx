import Image from "next/image"
import { Flag, GraduationCap, Trophy } from "lucide-react"
import { StudentRanking } from "@/components/dashboard/student-ranking"
import { cohorts } from "@/lib/school"
import { PhotoCredit } from "@/components/dashboard/photo-credit"
import { byPoints, type Student } from "@/lib/students"

export function RankingReport({ roster }: { roster: Student[] }) {
  const groups = cohorts.map(name => ({
    name, value: roster.filter(row => row.cohort === name).reduce((sum, row) => sum + row.points, 0),
  })).sort((a, b) => b.value - a.value)
  const top = roster.slice().sort(byPoints)[0]
  const highlights = [
    { title: "Sinh viên dẫn đầu", name: top?.name ?? "Chưa có", value: top?.points ?? 0, icon: Trophy },
    { title: "Khóa dẫn đầu", ...groups[0], icon: Flag },
    { title: "Điểm toàn khoa", name: "Công nghệ thông tin", value: groups.reduce((sum, row) => sum + row.value, 0), icon: GraduationCap },
  ]
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.52fr_1fr]">
      <StudentRanking students={roster} />
      <section className="panel overflow-hidden">
        <div className="relative h-52">
          <Image fill loading="eager" src="/images/sinh-vien-blu.webp" alt="" className="object-cover object-[50%_67%]" sizes="(max-width: 1024px) 90vw, 480px" />
          <PhotoCredit image="sinh-vien-blu" overlay />
        </div>
        <div className="px-5 py-6">
          <h2 className="panel-title mb-3">Thành tích của khoa</h2>
          <ul className="divide-y">
            {highlights.map(item => (
              <li key={item.title} className="flex items-center gap-3 py-4 text-sm">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><item.icon size={20} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">{item.title}</p>
                  <p className="mt-1 font-bold wrap-anywhere">{item.name}</p>
                </div>
                <span className="font-bold text-primary">{item.value.toLocaleString("vi-VN")} điểm</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
