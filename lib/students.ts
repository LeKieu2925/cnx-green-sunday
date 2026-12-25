export type Student = {
  id: string
  name: string
  mssv: string
  points: number
  activities: number
  badge: string
}

export const students: Student[] = [
  { id: "1", name: "Nguyễn Minh Anh", mssv: "20201234", points: 820, activities: 12, badge: "Học bổng xanh" },
  { id: "2", name: "Trần Thị Bích Chi", mssv: "20205678", points: 670, activities: 9, badge: "Top 10" },
  { id: "3", name: "Lê Văn Đức", mssv: "20203456", points: 540, activities: 7, badge: "Đang tăng điểm" },
  { id: "4", name: "Phạm Minh Khoa", mssv: "20207890", points: 510, activities: 8, badge: "" },
  { id: "5", name: "Hoàng Thị Lan", mssv: "20201111", points: 480, activities: 6, badge: "" },
  { id: "6", name: "Vũ Đình Nam", mssv: "20202222", points: 450, activities: 5, badge: "" },
]

export function byPoints(a: Student, b: Student) {
  return b.points - a.points || b.activities - a.activities
}
