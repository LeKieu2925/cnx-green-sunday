"use client"

import Image from "next/image"
import { Copy, Download, Maximize2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { profile } from "@/lib/school"

const studentId = profile.mssv
const qrImage = `/images/student-${studentId}.svg`

async function copyId() {
  try {
    await navigator.clipboard.writeText(studentId)
    toast.success("Đã sao chép mã sinh viên")
  } catch {
    toast.error("Không thể sao chép tự động. Hãy chọn mã sinh viên bên dưới tên.")
  }
}

export function PersonalCode() {
  return (
    <section className="panel flex flex-col items-center overflow-hidden p-5 sm:p-8">
      <h2 className="panel-title self-start">Mã QR cá nhân</h2>
      <div className="my-5 flex items-center gap-3">
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-secondary text-lg font-extrabold text-primary">MK</span>
        <div>
          <p className="text-lg font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{studentId} · {profile.cohort}</p>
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
          <DialogDescription>{profile.name} · {studentId}</DialogDescription>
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
