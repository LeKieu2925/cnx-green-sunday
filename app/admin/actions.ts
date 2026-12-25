"use server"

import { randomUUID } from "node:crypto"
import { type Activity } from "@/lib/activities"
import { getAdminRoster } from "@/lib/demo-data"
import { readCookie, writeCookie } from "@/lib/demo-cookie"
import { photos, type Photo } from "@/lib/photos"
import { cohorts, profile } from "@/lib/school"
import { requireRole } from "@/lib/session"

function field(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim()
}

export async function createActivity(form: FormData) {
  await requireRole("admin")
  const title = field(form, "title")
  const location = field(form, "location")
  const start = field(form, "start")
  const end = field(form, "end")
  const date = field(form, "date")
  const capacity = Number(field(form, "capacity"))
  const description = field(form, "description") || "Hãy đến trước 15 phút để điểm danh và nhận nhiệm vụ."
  const image = field(form, "image") as Photo
  const time = /^([01]\d|2[0-3]):[0-5]\d$/
  if (!title || title.length > 85 || !location || location.length > 60) return "Hãy kiểm tra tên và địa điểm hoạt động."
  if (!time.test(start) || !time.test(end) || end <= start) return "Giờ kết thúc phải sau giờ bắt đầu."
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date) return "Ngày tổ chức không hợp lệ."
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 9999) return "Vui lòng nhập số chỗ từ 1 đến 9.999."
  if (!Object.hasOwn(photos, image) || description.length > 600) return "Hãy kiểm tra ảnh và mô tả hoạt động."
  const activity: Activity = {
    id: randomUUID(), title, location, description, image, date, capacity,
    count: 0, status: "upcoming", tags: ["Môi trường", "Tình nguyện"], time: start + " – " + end,
  }
  const previous = await readCookie<Activity[]>("cnx-events", [])
  return writeCookie("cnx-events", [activity, ...previous])
}

export async function changeStudent(mode: "create" | "edit" | "points" | "delete", id: string | undefined, form: FormData) {
  const roster = await getAdminRoster()
  const student = roster.find(row => row.id === id)
  if (mode !== "create" && !student) return "Không tìm thấy sinh viên."
  if (mode === "delete") {
    if (student?.mssv === profile.mssv) return "Không thể xóa tài khoản đăng nhập mẫu."
    return writeCookie("cnx-roster", roster.filter(row => row.id !== id))
  }
  const amount = Number(field(form, "points"))
  if (!Number.isInteger(amount) || amount < 0 || amount > 999999) return "Điểm xanh không hợp lệ."
  if (mode === "points" && student) {
    if (!amount || student.points + amount > 999999) return "Kiểm tra lại số điểm cộng thêm."
    return writeCookie("cnx-roster", roster.map(row => row.id === id ? { ...row, points: row.points + amount } : row))
  }
  if (mode !== "create" && mode !== "edit") return "Thao tác không hợp lệ."
  const name = field(form, "name")
  const mssv = field(form, "mssv").toUpperCase()
  const cohort = field(form, "cohort")
  if (!name || name.length > 70 || !/^[A-Z0-9-]{1,20}$/.test(mssv) || !cohorts.includes(cohort)) return "Vui lòng kiểm tra tên, mã sinh viên và khóa học."
  if (student?.mssv === profile.mssv && (name !== profile.name || mssv !== profile.mssv || cohort !== profile.cohort)) {
    return "Thông tin tài khoản đăng nhập mẫu được giữ cố định."
  }
  if (roster.some(row => row.mssv === mssv && (mode === "create" || row.id !== id))) return "Mã sinh viên này đã có trong danh sách."
  const info = { name, mssv, cohort, points: amount }
  return writeCookie("cnx-roster", mode === "create"
    ? [{ ...info, id: randomUUID(), activities: 0, badge: "" }, ...roster]
    : roster.map(row => row.id === id ? { ...row, ...info } : row))
}
