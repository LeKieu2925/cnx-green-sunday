"use client"

import Image from "next/image"
import { Flag, GraduationCap, Trophy } from "lucide-react"
import { StudentRanking } from "@/components/dashboard/student-ranking"
import { useDemoList } from "@/hooks/use-demo-list"
import { byPoints, students } from "@/lib/students"

export function RankingReport() {
  const [roster] = useDemoList("students", students)
  const top = roster.slice().sort(byPoints)[0]
  const highlights = [
    { title: "Sinh viên dẫn đầu", name: top?.name ?? "Chưa có", value: top?.points ?? 0, icon: Trophy },
    { title: "Chi đoàn dẫn đầu", name: "Chi đoàn QTL", value: 392, icon: Flag },
    { title: "Khoa dẫn đầu", name: "CNTT", value: 2840, icon: GraduationCap },
  ]
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.52fr_1fr]">
      <StudentRanking students={roster} />
      <section className="panel overflow-hidden">
        <div className="relative h-32">
          <Image fill loading="eager" src="/images/campaign.webp" alt="" className="object-cover object-right" sizes="(max-width: 1024px) 90vw, 480px" />
        </div>
        <div className="px-5 py-6">
          <h2 className="panel-title mb-3">Thành tích dẫn đầu</h2>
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
