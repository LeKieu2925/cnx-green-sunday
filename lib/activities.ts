import type { Photo } from "./photos"

export type Activity = {
  id: string
  title: string
  time: string
  date: string
  location: string
  count: number
  capacity: number
  status: "upcoming" | "completed" | "ongoing" | "cancelled"
  tags: string[]
  image: Photo
  description: string
}

export const statuses = {
  upcoming: "Sắp diễn ra",
  completed: "Đã diễn ra",
  ongoing: "Đang diễn ra",
  cancelled: "Đã hủy",
}

// Sample schedule for the demo. Source articles document the photographs only.
export const activities: Activity[] = [
  {
    id: "nha-mat", title: "Làm sạch đê biển Nhà Mát", time: "07:00 – 10:00", date: "2027-01-03",
    location: "Nhà Mát, phường Hiệp Thành, Cà Mau", count: 32, capacity: 50, status: "upcoming", tags: ["Môi trường", "Tình nguyện"],
    image: "nha-mat", description: "Cùng sinh viên Trường Đại học Bạc Liêu thu gom rác dọc đê biển Nhà Mát. Mỗi nhóm phụ trách một đoạn đê và phân loại rác trước khi bàn giao.",
  },
  {
    id: "tam-giang", title: "Trồng cây mắm ven sông Tam Giang", time: "07:30 – 10:30", date: "2027-01-10",
    location: "Ấp Trảng Lớn, xã Tam Giang, Cà Mau", count: 21, capacity: 40, status: "upcoming", tags: ["Môi trường", "Tình nguyện"],
    image: "tam-giang", description: "Tìm hiểu vai trò của rừng ngập mặn và cùng người dân trồng cây mắm ven sông theo hướng dẫn của đội phụ trách địa phương.",
  },
  {
    id: "tai-che", title: "Đổi chai nhựa lấy cây xanh", time: "08:00 – 11:00", date: "2027-01-17",
    location: "Xã Lương Thế Trân, Cà Mau", count: 18, capacity: 35, status: "upcoming", tags: ["Môi trường"],
    image: "tai-che", description: "Hỗ trợ điểm tiếp nhận chai nhựa, hướng dẫn học sinh phân loại và ghi nhận lượng vật liệu thu được bằng bảng theo dõi của khoa.",
  },
  {
    id: "khuon-vien", title: "Chủ nhật xanh tại Đại học Bạc Liêu", time: "07:00 – 09:30", date: "2026-12-27",
    location: "178 Võ Thị Sáu, phường Bạc Liêu, Cà Mau", count: 26, capacity: 40, status: "ongoing", tags: ["Tình nguyện"],
    image: "khuon-vien", description: "Tập trung tại sân trường, nhận dụng cụ và chia nhóm vệ sinh khu vực giảng đường, lối đi và bồn cây.",
  },
  {
    id: "da-bac", title: "Phủ xanh bờ biển Đá Bạc", time: "07:00 – 10:00", date: "2027-01-24",
    location: "Xã Đá Bạc, Cà Mau", count: 16, capacity: 30, status: "upcoming", tags: ["Môi trường", "Tình nguyện"],
    image: "da-bac", description: "Cùng đoàn viên địa phương chăm sóc cây ven biển, ghi nhận vị trí trồng mới và theo dõi cây giống.",
  },
  {
    id: "nam-can", title: "Dọn đường ven sông ở Năm Căn", time: "07:30 – 09:30", date: "2026-12-20",
    location: "Ấp Tắc Năm Căn A, Cà Mau", count: 24, capacity: 30, status: "completed", tags: ["Tình nguyện"],
    image: "nam-can", description: "Sinh viên và người dân đã cùng phát quang cỏ dại, nhặt rác và dọn lối đi ven sông ở ấp Tắc Năm Căn A.",
  },
]

export function formatDay(date: string) {
  const [year, month, day] = date.split("-")
  return `${day}/${month}/${year}`
}
