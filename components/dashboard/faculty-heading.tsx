import { faculty, region, university } from "@/lib/school"

export function FacultyHeading({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h1 className="page-title">{children}</h1>
      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{faculty} · {university}</p>
      <p className="mt-1 text-xs font-semibold text-primary">{region} · Dữ liệu mẫu</p>
    </div>
  )
}
