import "server-only"
import { redirect } from "next/navigation"
import { readCookie } from "./demo-cookie"
import { homeFor, type Role } from "./school"

export function getRole() {
  return readCookie<Role | null>("cnx-session", null)
}

export async function requireRole(allowed?: Role) {
  const role = await getRole()
  if (!role) redirect("/dang-nhap")
  if (allowed && role !== allowed) redirect(homeFor(role))
  return role
}
