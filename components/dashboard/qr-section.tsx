"use client"

import { useState } from "react"
import Image from "next/image"
import { Camera, CameraOff, CheckCircle2, Clock3, Copy, Download, MapPin, Maximize2, RefreshCw, ScanLine, Users } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"

const studentId = "20201234"
const qrImage = `/images/student-${studentId}.svg`

async function copyId() {
  try {
    await navigator.clipboard.writeText(studentId)
    toast.success("Đã sao chép mã sinh viên")
  } catch {
    toast.error("Không thể sao chép tự động. Hãy chọn mã sinh viên bên dưới tên.")
  }
}

function PersonalCode() {
  return (
    <section className="panel flex flex-col items-center overflow-hidden p-5 sm:p-8">
      <h2 className="panel-title self-start">Mã QR cá nhân</h2>
      <div className="my-5 flex items-center gap-3">
        <Image width={56} height={56} alt="" src="/images/profile.webp" className="rounded-full" />
        <div>
          <p className="text-lg font-bold">Mỹ Kiều</p>
          <p className="mt-1 text-sm text-muted-foreground">{studentId} · CNTT K62</p>
        </div>
      </div>
      <Dialog>
        <DialogTrigger className="relative rounded-3xl border-2 border-secondary p-1.5 hover:border-primary" aria-label="Phóng to mã QR">
          <Image alt="Mã QR sinh viên" src={qrImage} width={248} height={248} loading="eager" className="rounded-2xl" />
          <Maximize2 className="absolute right-3 bottom-3 size-4 text-primary" />
        </DialogTrigger>
        <DialogContent className="text-center">
          <DialogTitle>Mã QR cá nhân</DialogTitle>
          <Image alt="Mã QR sinh viên phóng to" src={qrImage} width={480} height={480} />
          <DialogDescription>Mỹ Kiều · {studentId}</DialogDescription>
        </DialogContent>
      </Dialog>
      <p className="my-5 max-w-xs text-center text-sm leading-relaxed text-muted-foreground">
        Đưa mã này cho ban tổ chức để điểm danh. Chạm vào mã để phóng to.
      </p>
      <div className="mt-auto flex w-full flex-wrap justify-center gap-2">
        <Button variant="outline" className="h-11" onClick={copyId}><Copy /> Sao chép MSSV</Button>
        <Button asChild className="h-11"><a href={qrImage} download="ma-sinh-vien.svg"><Download /> Tải mã QR</a></Button>
      </div>
    </section>
  )
}

function Scanner() {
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
            <p className="font-bold">Điểm danh thành công</p>
            <p>Nguyễn Minh An · +12 Điểm xanh</p>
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

export function QRSection() {
  return (
    <div className="grid items-stretch gap-5 md:grid-cols-[0.9fr_1.1fr]">
      <PersonalCode />
      <div className="grid gap-5">
        <section className="panel relative isolate overflow-hidden p-5 sm:p-6">
          <Image alt="" src="/images/campaign.webp" fill loading="eager" className="-z-20 object-cover object-right" sizes="(max-width: 768px) 100vw, 640px" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-white via-white/95 to-white/20" />
          <span className="tag"><span className="size-2 rounded-full bg-primary" />Đang diễn ra</span>
          <h2 className="mt-3 mb-2 text-xl font-extrabold">Ngày Chủ nhật xanh</h2>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#355848] [&>p]:flex [&>p]:items-center [&>p]:gap-1.5 [&_svg]:size-4">
            <p className="w-full"><MapPin />Sân sự kiện, Campus Green</p>
            <p><Clock3 />09:00 – 11:30</p>
            <p><Users />1.248 / 1.500</p>
          </div>
        </section>
        <Scanner />
      </div>
    </div>
  )
}
