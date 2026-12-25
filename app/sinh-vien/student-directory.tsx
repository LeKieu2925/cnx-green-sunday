"use client"

import { useState, useTransition, type FormEvent } from "react"
import { Leaf, Medal, Pencil, Plus, Trash2, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CampaignOverview } from "@/components/dashboard/campaign-stats"
import { SearchField, NoResults, normalizeSearch } from "@/components/dashboard/search"
import { StudentAvatar } from "@/components/dashboard/student-ranking"
import { changeStudent } from "@/app/admin/actions"
import { FacultyHeading } from "@/components/dashboard/faculty-heading"
import { cohorts, profile } from "@/lib/school"
import { byPoints, type Student } from "@/lib/students"
import { cn } from "@/lib/utils"

type Action = { mode: "create"; student?: undefined } | { mode: "edit" | "points" | "delete"; student: Student }

const labels = {
  create: "Thêm sinh viên",
  edit: "Chỉnh sửa sinh viên",
  points: "Cộng Điểm xanh",
  delete: "Xóa sinh viên",
}

function StudentForm({ action, onSave, onClose }: {
  action: Action
  onSave: () => void
  onClose: () => void
}) {
  const { mode, student } = action
  const [error, setError] = useState("")

  const locked = student?.mssv === profile.mssv
  const [pending, startTransition] = useTransition()
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    startTransition(async () => {
      const message = await changeStudent(mode, student?.id, form)
      if (message) setError(message)
      else onSave()
    })
  }

  return (
    <Dialog open onOpenChange={open => { if (!open) onClose() }}>
      <DialogContent>
        <DialogTitle>{labels[mode]}</DialogTitle>
        <DialogDescription>
          {mode === "delete"
            ? `Xóa ${student.name} (${student.mssv}) khỏi danh sách trên trình duyệt này? Thao tác này không thể hoàn tác.`
            : mode === "points" ? `${student.name} hiện có ${student.points} Điểm xanh.`
            : locked ? "Chỉ có thể sửa điểm của tài khoản đăng nhập mẫu." : "Hồ sơ mẫu được lưu trên trình duyệt này và không tạo tài khoản đăng nhập."}
        </DialogDescription>
        <form className="grid gap-4" onSubmit={submit}>
          {(mode === "edit" || mode === "create") && (
            <>
              <label className="form-label">Họ và tên<input className="field" name="name" readOnly={locked} required defaultValue={student?.name} maxLength={70} /></label>
              <label className="form-label">Mã sinh viên<input className="field" name="mssv" readOnly={locked} required defaultValue={student?.mssv} maxLength={20} /></label>
              <label className="form-label">Khóa học
                <select className="field" name="cohort" defaultValue={student?.cohort}>
                  {cohorts.filter(value => !locked || value === student?.cohort).map(value => <option key={value}>{value}</option>)}
                </select>
              </label>
            </>
          )}
          {mode !== "delete" && (
            <label className="form-label">
              {mode === "points" ? "Số điểm cộng thêm" : "Điểm xanh"}
              <input type="number" className="field" name="points" max={999999} min={mode === "points" ? 1 : 0} required defaultValue={mode === "points" ? 10 : student?.points ?? 0} />
            </label>
          )}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Hủy</Button>
            <Button disabled={pending} variant={mode === "delete" ? "destructive" : "default"}>
              {mode === "delete" ? "Xác nhận xóa" : mode === "points" ? "Cộng điểm" : "Lưu thông tin"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function StudentDirectory({ roster, activities }: { roster: Student[]; activities: number }) {
  const [action, setAction] = useState<Action | null>(null)
  const [query, setQuery] = useState("")
  const ranking = roster.slice().sort(byPoints)
  const results = ranking.filter(row => normalizeSearch(`${row.name} ${row.mssv} ${row.cohort}`).includes(normalizeSearch(query)))

  function applyChange() {
    if (action?.mode === "create" || action?.mode === "edit") setQuery("")
    setAction(null)
    toast.success("Đã cập nhật danh sách trên trình duyệt này")
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FacultyHeading>Quản lý sinh viên</FacultyHeading>
        <Button className="h-11 font-bold" onClick={() => setAction({ mode: "create" })}><UserPlus />Thêm sinh viên</Button>
      </div>
      <CampaignOverview roster={roster} activities={activities} />
      {!!ranking.length && (
        <section>
          <h2 className="panel-title mb-4">Top sinh viên tích cực</h2>
          <div className="grid gap-3 md:grid-cols-3 lg:gap-5">
            {ranking.slice(0, 3).map((student, index) => (
              <div key={student.id} className={cn("panel flex items-center gap-3 p-4 sm:p-5 md:max-xl:flex-col md:max-xl:text-center", index === 0 && "border-emerald-200 bg-linear-to-r from-white to-[#e8f9ee]")}>
                <Medal size={30} className={cn("shrink-0", ["text-amber-500", "text-slate-400", "text-orange-500"][index])} />
                <div className="min-w-0 flex-1">
                  <p className="font-bold wrap-anywhere">{student.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Hạng {index + 1} · {student.activities} hoạt động</p>
                </div>
                <span className="tag">{student.points} <Leaf size={14} /><span className="sr-only">Điểm xanh</span></span>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="panel px-4 py-3 sm:px-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3 py-2">
          <h2 className="panel-title">Danh sách sinh viên <span className="ml-1 text-sm text-muted-foreground" aria-live="polite">({results.length})</span></h2>
          <div className="w-full sm:w-80"><SearchField text="Tìm tên, mã sinh viên, khóa học…" value={query} onChange={setQuery} /></div>
        </div>
        <ul className="divide-y border-t">
          {results.map(student => {
            const rank = ranking.indexOf(student)
            return (
              <li key={student.id} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 py-4 md:grid-cols-[1fr_130px_120px_auto]">
                <div className="col-span-2 flex min-w-0 items-center gap-3 md:col-auto">
                  <StudentAvatar name={student.name} rank={rank} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold wrap-anywhere">{student.name}</p>
                      {student.badge && <span className="tag hidden bg-muted text-muted-foreground lg:inline-flex">{student.badge}</span>}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground wrap-anywhere">{student.mssv} · {student.cohort}<span className="md:hidden"> · {student.activities} hoạt động</span></p>
                  </div>
                </div>
                <span className="hidden text-sm text-muted-foreground md:block">{student.activities} hoạt động</span>
                <span className="text-sm font-bold text-primary">{student.points.toLocaleString("vi-VN")} điểm</span>
                <div className="flex gap-1">
                  {([
                    { mode: "points", icon: Plus },
                    { mode: "edit", icon: Pencil },
                    { mode: "delete", icon: Trash2 },
                  ] as const).filter(item => item.mode !== "delete" || student.mssv !== profile.mssv).map(({ mode, icon: Icon }) => (
                    <Button key={mode} variant="ghost" size="icon-lg" aria-label={`${labels[mode]} · ${student.name}`} title={labels[mode]}
                      className={cn(mode === "delete" && "text-destructive hover:bg-red-50 hover:text-destructive", mode === "points" && "bg-secondary text-primary")}
                      onClick={() => setAction({ mode, student })}><Icon /></Button>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
        {!roster.length ? <p className="p-8 text-center text-muted-foreground">Chưa có sinh viên trong danh sách.</p> : !results.length && (
          <NoResults reset={() => setQuery("")}>Không tìm thấy sinh viên phù hợp.</NoResults>
        )}
      </section>
      {action && <StudentForm action={action} onSave={applyChange} onClose={() => setAction(null)} />}
    </div>
  )
}
