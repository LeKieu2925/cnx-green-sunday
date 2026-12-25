"use server"

import { getCatalog } from "@/lib/demo-data"
import { writeCookie } from "@/lib/demo-cookie"
import { requireRole } from "@/lib/session"

export async function setRegistration(id: string, join: boolean) {
  await requireRole("student")
  const { items, registered } = await getCatalog()
  const event = items.find(item => item.id === id)
  if (!event || event.status !== "upcoming") return "Hoạt động chưa mở đăng ký."
  if (join === registered.includes(id)) return ""
  if (join && event.count >= event.capacity) return "Hoạt động đã hết chỗ."
  return writeCookie("cnx-enrolled", join ? [...registered, id] : registered.filter(item => item !== id))
}
