import { profile } from "./school"

export type Student = {
  id: string
  name: string
  mssv: string
  cohort: string
  points: number
  activities: number
  badge: string
}

export const students: Student[] = [
  { id: "1", ...profile, points: 640, activities: 8, badge: "Tình nguyện viên" },
  { id: "2", name: "Trần Thị Bích Chi", mssv: "20205678", cohort: "CNTT K18", points: 670, activities: 9, badge: "Đại sứ xanh" },
  { id: "3", name: "Lê Văn Đức", mssv: "20203456", cohort: "CNTT K17", points: 540, activities: 7, badge: "" },
  { id: "4", name: "Phạm Minh Khoa", mssv: "20207890", cohort: "CNTT K19", points: 510, activities: 8, badge: "" },
  { id: "5", name: "Hoàng Thị Lan", mssv: "20201111", cohort: "CNTT K16", points: 480, activities: 6, badge: "" },
  { id: "6", name: "Vũ Đình Nam", mssv: "20202222", cohort: "CNTT K19", points: 450, activities: 5, badge: "" },
  { id: "7", name: "Nguyễn Minh Anh", mssv: "20204006", cohort: "CNTT K18", points: 400, activities: 5, badge: "" },
  { id: "8", name: "Lý Gia Hân", mssv: "20201579", cohort: "CNTT K17", points: 300, activities: 4, badge: "" },
]

export function byPoints(a: Student, b: Student) {
  return b.points - a.points || b.activities - a.activities
}
