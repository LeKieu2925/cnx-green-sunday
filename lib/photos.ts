const studentUnion = {
  source: "Hội Sinh viên Trường Đại học Bạc Liêu",
  href: "https://hoisinhvien.blu.edu.vn/sinh-vien-truong-dai-hoc-bac-lieu-huong-ung-chien-dich-clean-up-viet-nam-lan-thu-8-11176",
}
const youthUnion = {
  source: "Đoàn trường Đại học Bạc Liêu",
  href: "https://doanthanhnien.blu.edu.vn/chuong-trinh-chu-nhat-xanh-lan-4-nam-2025-11174",
}
function newspaper(article: string) {
  return { source: "Báo Cà Mau", href: "https://baocamau.vn/" + article + ".html" }
}
const greenProjects = newspaper("index.php/nhung-mo-hinh-xanh-vi-cong-dong-a129426")

export const photos = {
  "nha-mat": { ...studentUnion, label: "Dọn rác ở đê biển Nhà Mát" },
  "tinh-nguyen": { ...studentUnion, label: "Sinh viên tình nguyện tại Nhà Mát" },
  "sinh-vien-blu": { ...studentUnion, label: "Sinh viên Trường Đại học Bạc Liêu" },
  "khuon-vien": { ...youthUnion, label: "Chủ nhật xanh tại trường" },
  "tam-giang": { ...newspaper("lan-toa-trach-nhiem-bao-ve-rung-a123769"), label: "Trồng rừng ở Tam Giang" },
  "da-bac": { ...greenProjects, label: "Trồng cây ở Đá Bạc" },
  "tai-che": { ...greenProjects, label: "Thu gom chai nhựa tại Lương Thế Trân" },
  "nam-can": { ...newspaper("lan-toa-ngay-chu-nhat-xanh--a35093"), label: "Dọn đường ở Năm Căn" },
  "ven-bien": { ...newspaper("gia-tri-vang-cua-la-phoi-xanh--a134226"), label: "Rừng ngập mặn ven biển Cà Mau" },
}

export type Photo = keyof typeof photos
