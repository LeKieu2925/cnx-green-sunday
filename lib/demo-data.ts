import "server-only"
import { activities, type Activity } from "./activities"
import { students, byPoints } from "./students"
import { readCookie } from "./demo-cookie"
import { profile } from "./school"
import { requireRole } from "./session"

export async function getAdminRoster() {
  await requireRole("admin")
  return readCookie("cnx-roster", students)
}

export async function getPersonalStats() {
  await requireRole("student")
  const roster = await readCookie("cnx-roster", students)
  const ranked = [...roster].sort(byPoints)
  const index = ranked.findIndex(row => row.mssv === profile.mssv)
  const { points, activities } = ranked[index]
  return { points, activities, rank: index + 1 }
}

export async function getCatalog() {
  const role = await requireRole()
  const custom = await readCookie<Activity[]>("cnx-events", [])
  const enrolled = await readCookie<string[]>("cnx-enrolled", [])
  const items = [...custom, ...activities].map(item => ({
    ...item, count: item.count + Number(enrolled.includes(item.id)),
  }))
  return { role, items, registered: role === "student" ? enrolled : [] }
}
