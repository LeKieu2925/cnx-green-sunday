import { Search, SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function normalizeSearch(input: string) {
  return input.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll("đ", "d")
}

export function SearchField({ text, value, onChange }: { text: string; value: string; onChange: (next: string) => void }) {
  return (
    <label className="relative block min-w-0">
      <Search size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground" />
      <Input type="search" aria-label={text} placeholder={text} className="h-11 rounded-xl bg-white pr-3 pl-11 shadow-none" value={value} onChange={e => onChange(e.target.value)} />
    </label>
  )
}

export function NoResults({ reset, children }: { reset: () => void; children: React.ReactNode }) {
  return (
    <div className="panel flex flex-col items-center gap-4 px-4 py-12 text-center text-sm text-muted-foreground" role="status">
      <SearchX className="size-10 text-primary" />
      <p>{children}</p>
      <Button variant="outline" onClick={reset}>Xóa bộ lọc</Button>
    </div>
  )
}
