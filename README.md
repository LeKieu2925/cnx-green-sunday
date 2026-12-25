# Chủ nhật xanh · Bản dùng thử

Quản lý hoạt động tình nguyện tại Cà Mau – Bạc Liêu cho Khoa Công nghệ thông tin, Trường Đại học Bạc Liêu. Chạy `pnpm install` và `pnpm dev`, sau đó mở [trang đăng nhập](http://localhost:3000/dang-nhap).

| Vai trò | Tài khoản mẫu | Mật khẩu mẫu | Chức năng |
| --- | --- | --- | --- |
| Quản trị khoa | `admin` | `Admin@BLU26` | Tạo hoạt động, quản lý sinh viên và điểm, xem báo cáo, mô phỏng quét QR |
| Sinh viên Mỷ Kiều | `20201234` | `SV@BLU26` | Lưu và đăng ký hoạt động, xem lịch, điểm và mã QR cá nhân |

Để đổi tài khoản, chọn ảnh đại diện rồi chọn **Đăng xuất**. Thử tạo hoạt động hoặc cộng điểm cho Mỷ Kiều, sau đó đăng nhập bằng mã sinh viên trong cùng trình duyệt để xem thay đổi. Thêm hồ sơ trong danh sách sinh viên chỉ tạo dữ liệu mẫu.

## Phạm vi dữ liệu

- Phiên đăng nhập có hiệu lực 8 giờ. Ứng dụng kiểm tra quyền trên máy chủ khi mở trang và khi gửi thay đổi.
- Danh sách sinh viên, hoạt động tạo thêm và đăng ký được lưu tối đa 30 ngày trong cookie mã hóa trên trình duyệt hiện tại. Mục đã lưu dùng localStorage. Các thiết bị không đồng bộ với nhau.
- Lịch, tài khoản, điểm và số liệu là ví dụ. Quét thử chỉ minh họa giao diện điểm danh. Ảnh được lưu trong `public/images` và [liên kết tới bài gốc](lib/photos.ts).

## Cấu hình bản demo trên Vercel

Đặt `CNX_SESSION_SECRET` thành một chuỗi ngẫu nhiên riêng cho mỗi môi trường, dùng chung giữa các máy chủ của môi trường đó. Có thể tạo giá trị bằng `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`. Nếu bỏ trống, mỗi tiến trình sinh khóa tạm riêng nên phiên và dữ liệu mẫu có thể mất khi đổi tiến trình hoặc khởi động lại.

Đổi mật khẩu mẫu bằng `CNX_ADMIN_PASSWORD` và `CNX_STUDENT_PASSWORD` trước khi chia sẻ bản demo. Cấu hình các biến ở phía máy chủ. Chỉ dùng dữ liệu giả lập trong bản này.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
