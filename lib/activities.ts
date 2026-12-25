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
  image: string
  description: string
}

export const statuses = {
  upcoming: "Sắp diễn ra",
  completed: "Đã diễn ra",
  ongoing: "Đang diễn ra",
  cancelled: "Đã hủy",
}

export const activities: Activity[] = [
  {
    id: "beach", title: "Dọn rác bờ biển & tái chế", time: "08:00 – 10:30", date: "17/05",
    location: "Vũng Tàu", count: 72, capacity: 120, status: "upcoming", tags: ["Môi trường", "Tình nguyện"],
    image: "beach", description: "Cùng thu gom rác dọc bờ biển, phân loại vật liệu có thể tái chế và ghi nhận lượng rác thu được. Hãy mang theo mũ và bình nước cá nhân.",
  },
  {
    id: "planting", title: "Trồng 200 cây xanh cho khu dân cư", time: "15:00 – 17:00", date: "18/05",
    location: "Thủ Đức", count: 45, capacity: 100, status: "upcoming", tags: ["Môi trường", "Tình nguyện"],
    image: "planting", description: "Cùng người dân trồng cây giống và chăm sóc những mảng xanh mới trong khu dân cư. Bạn nên mang giày kín và mặc quần áo thoải mái.",
  },
  {
    id: "workshop", title: "Workshop tái chế sáng tạo", time: "09:30 – 11:00", date: "20/05",
    location: "Quận 3", count: 30, capacity: 50, status: "upcoming", tags: ["Môi trường"],
    image: "workshop", description: "Biến chai nhựa đã qua sử dụng thành chậu cây đầy màu sắc. Hãy mang theo một chai nhựa sạch để thực hành tại buổi workshop.",
  },
  {
    id: "river", title: "Ngày Chủ nhật xanh dọn kênh nhỏ", time: "07:30 – 09:00", date: "04/05",
    location: "Bình Thạnh", count: 95, capacity: 100, status: "completed", tags: ["Tình nguyện"],
    image: "river", description: "Sinh viên và người dân cùng thu gom rác, làm sạch lối đi ven kênh và phân loại rác sau khi thu gom.",
  },
  {
    id: "recycle", title: "Tập huấn phân loại rác tại nguồn", time: "13:30 – 15:00", date: "21/05",
    location: "Cầu Giấy", count: 28, capacity: 60, status: "upcoming", tags: ["Môi trường"],
    image: "recycle", description: "Thực hành phân loại rác sinh hoạt và tìm hiểu cách thu gom từng nhóm vật liệu để tái sử dụng tại trường.",
  },
  {
    id: "flowers", title: "Trồng hoa cho tuyến đường xanh", time: "16:00 – 18:00", date: "22/05",
    location: "Tây Hồ", count: 18, capacity: 40, status: "upcoming", tags: ["Môi trường", "Tình nguyện"],
    image: "flowers", description: "Cùng nhau trồng những luống hoa hai bên đường và phân nhóm tưới nước, chăm sóc hoa sau ngày ra quân.",
  },
]

export function formatDay(date: string) {
  const [year, month, day] = date.split("-")
  return day ? `${day}/${month}/${year}` : date
}
