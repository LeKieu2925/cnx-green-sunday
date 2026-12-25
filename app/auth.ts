"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { writeCookie } from "@/lib/demo-cookie"
import { homeFor, profile, type Role } from "@/lib/school"

export async function login(_previous: string, form: FormData) {
  const username = String(form.get("username") ?? "").trim().toLowerCase()
  const password = form.get("password")
  let role: Role | undefined
  if (username === "admin" && password === (process.env.CNX_ADMIN_PASSWORD || "Admin@BLU26")) {
    role = "admin"
  } else if (username === profile.mssv && password === (process.env.CNX_STUDENT_PASSWORD || "SV@BLU26")) {
    role = "student"
  }
  if (!role) return "Tài khoản hoặc mật khẩu chưa đúng. Vui lòng thử lại."
  await writeCookie("cnx-session", role)
  redirect(homeFor(role))
}

export async function logout() {
  const jar = await cookies()
  jar.delete("cnx-session")
  redirect("/dang-nhap")
}
