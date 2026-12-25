import Link from "next/link"
import { ArrowRight, Leaf, Trophy } from "lucide-react"
import { byPoints, type Student } from "@/lib/students"
import { cn } from "@/lib/utils"

export function StudentAvatar({ name, rank }: { name: string; rank: number }) {
  const colors = ["bg-[#ddf3e8] text-[#076442]", "bg-[#eee7ff] text-[#5338a0]", "bg-[#ffeed6] text-[#874406]", "bg-[#e2f2ff] text-[#235a96]"]
  return (
    <span aria-hidden="true" className={cn("grid size-10 shrink-0 place-items-center rounded-full text-sm font-extrabold", colors[rank % colors.length])}>
      {name.split(/\s+/).slice(-2).map(word => word[0]).join("").toUpperCase()}
    </span>
  )
}

export function StudentRanking({ students, compact = false }: { students: Student[]; compact?: boolean }) {
  const ranking = students.slice().sort(byPoints).slice(0, compact ? 4 : 6)
  return (
    <section className="panel px-4 pt-4 pb-2 sm:px-6 sm:pt-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-1">
        <h2 className="panel-title">Sinh viên nổi bật</h2>
        <Link href="/sinh-vien" className="text-link">Xem tất cả <ArrowRight size={15} /></Link>
      </div>
      <ol className="divide-y">
        {ranking.map((student, index) => (
          <li key={student.id} className="flex items-center gap-2.5 py-3.5 sm:gap-3">
            {index < 3
              ? <span className={["text-amber-500", "text-slate-400", "text-orange-500"][index]}>
                  <Trophy size={18} /><span className="sr-only">Hạng {index + 1}</span>
                </span>
              : <span className="w-[18px] text-center text-xs font-bold text-muted-foreground">{index + 1}</span>}
            <StudentAvatar name={student.name} rank={index} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold wrap-anywhere">{student.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{student.activities} hoạt động</p>
            </div>
            <span className="flex items-center gap-1.5 text-sm font-bold text-primary">
              {student.points.toLocaleString("vi-VN")}<Leaf size={15} /><span className="sr-only">điểm xanh</span>
            </span>
          </li>
        ))}
      </ol>
      {!ranking.length && <p className="py-6 text-sm text-muted-foreground">Chưa có sinh viên.</p>}
    </section>
  )
}
