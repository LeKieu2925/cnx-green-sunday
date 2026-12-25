"use client"

import { useActionState, useState } from "react"
import { ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { login } from "@/app/auth"

export function LoginForm() {
  const [error, submit, pending] = useActionState(login, "")
  const [visible, setVisible] = useState(false)
  return (
    <form action={submit} className="grid gap-5">
      <label className="form-label">Tài khoản
        <span className="relative">
          <UserRound className="absolute top-4 left-4 size-[18px] text-muted-foreground" />
          <input name="username" required autoComplete="username" placeholder="Tên đăng nhập hoặc mã sinh viên"
            className="field h-[50px] pl-11 placeholder:text-[13px]" />
        </span>
      </label>
      <div className="form-label">
        <label htmlFor="password">Mật khẩu</label>
        <div className="relative">
          <LockKeyhole className="absolute top-4 left-4 size-[18px] text-muted-foreground" />
          <input name="password" id="password" required type={visible ? "text" : "password"} placeholder="Nhập mật khẩu"
            autoComplete="current-password" className="field h-[50px] px-11 placeholder:text-[13px]" />
          <button type="button" aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"} onClick={() => setVisible(!visible)}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-xl text-muted-foreground hover:text-primary">
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" className="mt-1 h-[50px] text-[15px] font-bold" disabled={pending}>
        {pending ? "Đang đăng nhập…" : <>Đăng nhập <ArrowRight /></>}
      </Button>
      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        Bản dùng thử · Tài khoản, lịch và số liệu mẫu
      </p>
    </form>
  )
}
