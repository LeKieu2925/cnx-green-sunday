export const university = "Trường Đại học Bạc Liêu"
export const faculty = "Khoa Công nghệ thông tin"
export const region = "Cà Mau – Bạc Liêu"
export const profile = { name: "Mỷ Kiều", mssv: "20201234", cohort: "CNTT K19" }
export const cohorts = ["CNTT K19", "CNTT K18", "CNTT K17", "CNTT K16"]
export type Role = "admin" | "student"

export function homeFor(role: Role) {
  return role === "admin" ? "/admin" : "/"
}
