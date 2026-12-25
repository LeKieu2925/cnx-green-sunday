"use client"

import { useState } from "react"
import { Camera, CameraOff, CheckCircle2, RefreshCw, ScanLine } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { profile } from "@/lib/school"

export function Scanner() {
  const [enabled, setEnabled] = useState(true)
  const [scanned, setScanned] = useState(false)
  return (
    <section className="panel p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="panel-title">Quét mã điểm danh</h2>
        <span className="tag bg-amber-50 text-amber-800">Mô phỏng</span>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">Dùng thử quy trình điểm danh với dữ liệu mẫu.</p>
      <div className="relative flex h-52 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[#10372c] text-sm text-white" role="status">
        {scanned ? (
          <>
            <CheckCircle2 size={42} className="text-emerald-300" />
            <p className="font-bold">Mô phỏng điểm danh thành công</p>
            <p>{profile.name} · {profile.mssv}</p>
          </>
        ) : enabled ? (
          <>
            <div className="relative grid size-36 place-items-center rounded-2xl border border-dashed border-emerald-200/50">
              <ScanLine size={76} className="text-emerald-200" strokeWidth={1.25} />
              <div className="absolute inset-x-0 top-1/2 h-0.5 animate-pulse bg-emerald-300" />
            </div>
          </>
        ) : <><CameraOff size={32} /> Đã tắt máy quét</>}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <Camera size={18} className="text-primary" /> Máy quét
          <Switch checked={enabled} onCheckedChange={checked => { setEnabled(checked); setScanned(false) }} />
        </label>
        <Button onClick={() => setScanned(!scanned)} disabled={!enabled} className="h-11">
          {scanned ? <><RefreshCw />Quét lại</> : <><ScanLine />Quét thử</>}
        </Button>
      </div>
    </section>
  )
}
